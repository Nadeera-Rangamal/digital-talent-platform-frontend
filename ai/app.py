"""
Talent Platform - AI Service
Serves:
  1. POST /predict          -> comment sentiment (Positive/Negative/Neutral) + toxicity flag
  2. POST /chatbot           -> entertainment knowledge chatbot (retrieval-based)
  3. POST /feedback-summary  -> aggregate sentiment/toxicity stats + a natural-language summary

Run with: uvicorn app:app --host 0.0.0.0 --port 8001 --reload
"""

import os
import re
import random
import joblib
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from sklearn.metrics.pairwise import cosine_similarity

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# ────────────────────────────────────────────────────────────
# Load the SENTIMENT model (Positive/Negative binary)
# ────────────────────────────────────────────────────────────
SENTIMENT_MODEL_PATH = os.path.join(BASE_DIR, "sentiment", "model.joblib")
SENTIMENT_VECTORIZER_PATH = os.path.join(BASE_DIR, "sentiment", "vectorizer.joblib")

if not os.path.exists(SENTIMENT_MODEL_PATH) or not os.path.exists(SENTIMENT_VECTORIZER_PATH):
    raise FileNotFoundError(
        "Sentiment model files not found in ai/sentiment/. "
        "Run 'python train_model.py' inside ai/sentiment/ first."
    )

sentiment_model = joblib.load(SENTIMENT_MODEL_PATH)
sentiment_vectorizer = joblib.load(SENTIMENT_VECTORIZER_PATH)

# ────────────────────────────────────────────────────────────
# Load the TOXICITY model (toxic/non-toxic binary)
# ────────────────────────────────────────────────────────────
TOXICITY_MODEL_PATH = os.path.join(BASE_DIR, "sentiment", "toxicity_model.joblib")
TOXICITY_VECTORIZER_PATH = os.path.join(BASE_DIR, "sentiment", "toxicity_vectorizer.joblib")

if not os.path.exists(TOXICITY_MODEL_PATH) or not os.path.exists(TOXICITY_VECTORIZER_PATH):
    raise FileNotFoundError(
        "Toxicity model files not found in ai/sentiment/. "
        "Run 'python train_model.py' inside ai/sentiment/ first."
    )

toxicity_model = joblib.load(TOXICITY_MODEL_PATH)
toxicity_vectorizer = joblib.load(TOXICITY_VECTORIZER_PATH)

# ────────────────────────────────────────────────────────────
# Load the CHATBOT knowledge base (from ai/chatbot/) - unchanged
# ────────────────────────────────────────────────────────────
CHATBOT_VECTORIZER_PATH = os.path.join(BASE_DIR, "chatbot", "chatbot_vectorizer.joblib")
CHATBOT_VECTORS_PATH = os.path.join(BASE_DIR, "chatbot", "chatbot_question_vectors.joblib")
CHATBOT_DATA_PATH = os.path.join(BASE_DIR, "chatbot", "chatbot_data.joblib")

if not os.path.exists(CHATBOT_VECTORIZER_PATH):
    raise FileNotFoundError(
        "Chatbot files not found in ai/chatbot/. "
        "Run 'python train_chatbot.py' inside ai/chatbot/ first."
    )

chatbot_vectorizer = joblib.load(CHATBOT_VECTORIZER_PATH)
chatbot_bio_vectors = joblib.load(CHATBOT_VECTORS_PATH)
chatbot_data = joblib.load(CHATBOT_DATA_PATH)

# ────────────────────────────────────────────────────────────
# FastAPI app
# ────────────────────────────────────────────────────────────
app = FastAPI(title="Talent Platform AI Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def clean_text(text: str) -> str:
    text = str(text).lower()
    text = re.sub(r"http\S+|www\S+", "", text)
    text = re.sub(r"@\w+", "", text)
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


# ══════════════════════════════════════════════════════════
# 🔧 SENTIMENT LEXICON - fixes the "domain mismatch" problem.
#
# The sentiment model was trained on informal YouTube comments (slang,
# emoji-heavy text), so it sometimes misreads clean, grammatically-correct
# evaluative sentences (e.g. "quite disappointing", "flat and lifeless") -
# those exact words/phrasing are underrepresented in that training data.
#
# This lexicon acts as a lightweight "sanity check": if a comment clearly
# contains standard positive or negative English sentiment words, that
# signal is combined with the trained model's score instead of trusting
# the model alone. This is a common, well-established technique for
# improving domain robustness without needing to retrain the model.
# ══════════════════════════════════════════════════════════
POSITIVE_LEXICON = {
    "amazing", "awesome", "excellent", "fantastic", "wonderful", "brilliant",
    "great", "good", "love", "loved", "loving", "perfect", "beautiful",
    "stunning", "incredible", "impressive", "outstanding", "superb",
    "talented", "gifted", "skilled", "inspiring", "flawless", "masterpiece",
    "phenomenal", "spectacular", "gorgeous", "lovely", "fabulous", "best",
    "wow", "proud", "congratulations", "congrats", "bravo", "nice", "cool",
}

NEGATIVE_LEXICON = {
    "bad", "terrible", "awful", "horrible", "disappointing", "disappointed",
    "poor", "weak", "boring", "flat", "lifeless", "mediocre", "worst",
    "hate", "hated", "dislike", "sucks", "sucked", "cringe", "cringy",
    "trash", "garbage", "waste", "lazy", "sloppy", "unimpressive",
    "unimpressed", "rough", "rusty", "stiff", "dull", "flop", "fail",
    "failed", "lacking", "lacks", "overrated", "bland", "stale",
    "forgettable", "underwhelming", "annoying", "awkward", "messy",
}


def lexicon_score(cleaned_text: str) -> int:
    """Counts positive vs negative lexicon words in the text. Positive
    result leans positive, negative result leans negative, 0 means no
    strong lexicon signal either way."""
    words = cleaned_text.split()
    pos_count = sum(1 for w in words if w in POSITIVE_LEXICON)
    neg_count = sum(1 for w in words if w in NEGATIVE_LEXICON)
    return pos_count - neg_count


def classify_sentiment(cleaned_text: str) -> tuple[str, float]:
    """
    Combines the trained model's decision score with the lexicon check.
    Returns (sentiment_label, raw_model_score).
    """
    sentiment_vec = sentiment_vectorizer.transform([cleaned_text])
    model_score = sentiment_model.decision_function(sentiment_vec)[0]
    lex = lexicon_score(cleaned_text)

    # If the lexicon strongly disagrees with the model, trust the lexicon -
    # explicit sentiment words are a more reliable signal than a model
    # trained on a different style of text.
    if lex > 0 and model_score < 0:
        sentiment = "positive"
    elif lex < 0 and model_score > 0:
        sentiment = "negative"
    else:
        sentiment = "positive" if model_score > 0 else "negative"

    return sentiment, float(model_score)


@app.get("/")
def health_check():
    return {
        "status": "ok",
        "message": "AI service is running",
        "chatbot_knowledge_base_size": len(chatbot_data),
    }


# ── SENTIMENT + TOXICITY ENDPOINT ───────────────────────────
class CommentIn(BaseModel):
    text: str


class SentimentOut(BaseModel):
    sentiment: str        # "Positive" | "Negative" | "Neutral"
    is_toxic: bool
    original_text: str


NEUTRAL_CONFIDENCE_THRESHOLD = 0.3


@app.post("/predict", response_model=SentimentOut)
def predict_sentiment(payload: CommentIn):
    if not payload.text or not payload.text.strip():
        raise HTTPException(status_code=400, detail="text cannot be empty")

    cleaned = clean_text(payload.text)
    if not cleaned:
        return SentimentOut(sentiment="Neutral", is_toxic=False, original_text=payload.text)

    toxicity_vec = toxicity_vectorizer.transform([cleaned])
    is_toxic = bool(toxicity_model.predict(toxicity_vec)[0] == "toxic")

    raw_sentiment, decision_score = classify_sentiment(cleaned)  # 🔧 uses the lexicon-assisted classifier now

    # Only call it "Neutral" when BOTH the model is unsure AND there's no
    # lexicon signal either way - otherwise a clear lexicon word should win.
    lex = lexicon_score(cleaned)
    if abs(decision_score) < NEUTRAL_CONFIDENCE_THRESHOLD and lex == 0:
        sentiment = "Neutral"
    else:
        sentiment = raw_sentiment.capitalize()

    return SentimentOut(sentiment=sentiment, is_toxic=is_toxic, original_text=payload.text)


# ── FEEDBACK SUMMARY ENDPOINT ───────────────────────────────
class FeedbackSummaryIn(BaseModel):
    comments: List[str]


class FeedbackSummaryOut(BaseModel):
    total_comments: int
    positive: int
    negative: int
    neutral: int
    toxic_count: int
    positive_pct: int
    negative_pct: int
    neutral_pct: int
    overall: str
    summary_text: str


def build_summary_text(total, positive_pct, negative_pct, neutral_pct, toxic_count) -> str:
    if positive_pct >= 75:
        templates = [
            f"Viewers are loving this — {positive_pct}% of the {total} comments were positive, with very little criticism.",
            f"This performance is landing well with the audience: {positive_pct}% positive feedback out of {total} comments.",
            f"A strongly positive response here, {positive_pct}% of {total} viewers left encouraging comments.",
        ]
    elif positive_pct >= 60:
        templates = [
            f"Overall reception is positive — {positive_pct}% of {total} comments were favourable, though a few viewers had some criticism.",
            f"Most viewers enjoyed this, with {positive_pct}% positive comments out of {total}, alongside some mixed opinions.",
        ]
    elif negative_pct >= 40:
        templates = [
            f"This one needs attention — {negative_pct}% of {total} comments were negative, more than the {positive_pct}% that were positive.",
            f"Feedback here leans critical: {negative_pct}% negative vs {positive_pct}% positive across {total} comments.",
        ]
    else:
        templates = [
            f"Reactions are mixed — {positive_pct}% positive, {negative_pct}% negative, and {neutral_pct}% neutral across {total} comments.",
            f"No clear consensus yet: opinions are split fairly evenly across {total} comments.",
        ]

    summary = random.choice(templates)

    if toxic_count == 1:
        summary += " 1 comment was flagged and removed for inappropriate content."
    elif toxic_count > 1:
        summary += f" {toxic_count} comments were flagged and removed for inappropriate content."

    return summary


@app.post("/feedback-summary", response_model=FeedbackSummaryOut)
def feedback_summary(payload: FeedbackSummaryIn):
    if not payload.comments:
        return FeedbackSummaryOut(
            total_comments=0, positive=0, negative=0, neutral=0, toxic_count=0,
            positive_pct=0, negative_pct=0, neutral_pct=0,
            overall="No Comments Yet",
            summary_text="No comments yet — be the first to share your thoughts!",
        )

    positive = negative = neutral = toxic_count = 0

    for raw_text in payload.comments:
        cleaned = clean_text(raw_text)
        if not cleaned:
            neutral += 1
            continue

        toxicity_vec = toxicity_vectorizer.transform([cleaned])
        if toxicity_model.predict(toxicity_vec)[0] == "toxic":
            toxic_count += 1

        raw_sentiment, decision_score = classify_sentiment(cleaned)  # 🔧 lexicon-assisted
        lex = lexicon_score(cleaned)

        if abs(decision_score) < NEUTRAL_CONFIDENCE_THRESHOLD and lex == 0:
            neutral += 1
        elif raw_sentiment == "positive":
            positive += 1
        else:
            negative += 1

    total = len(payload.comments)
    positive_pct = round(positive / total * 100)
    negative_pct = round(negative / total * 100)
    neutral_pct = round(neutral / total * 100)

    if positive_pct >= 60:
        overall = "Mostly Positive"
    elif negative_pct >= 40:
        overall = "Needs Attention"
    else:
        overall = "Mixed / Neutral"

    summary_text = build_summary_text(total, positive_pct, negative_pct, neutral_pct, toxic_count)

    return FeedbackSummaryOut(
        total_comments=total,
        positive=positive,
        negative=negative,
        neutral=neutral,
        toxic_count=toxic_count,
        positive_pct=positive_pct,
        negative_pct=negative_pct,
        neutral_pct=neutral_pct,
        overall=overall,
        summary_text=summary_text,
    )


# ── CHATBOT ENDPOINT (unchanged) ────────────────────────────
class ChatIn(BaseModel):
    message: str


class ChatOut(BaseModel):
    answer: str
    person_name: str
    confidence: float


SIMILARITY_THRESHOLD = 0.15
EXCERPT_WORD_COUNT = 50

TOPIC_KEYWORDS = [
    "music", "song", "sing", "singer", "songwriter", "musician", "band",
    "album", "composer", "rapper", "dj",
    "dance", "dancer", "choreograph", "ballet",
    "act", "actor", "actress", "movie", "film", "hollywood", "cinema",
    "art", "artist", "paint", "sculpt", "draw",
    "theatre", "theater", "drama", "broadway", "play",
    "comedian", "comedy", "entertain", "celebrity", "famous", "performer",
    "talent", "star", "show",
]


def is_on_topic(cleaned_message: str) -> bool:
    return any(keyword in cleaned_message for keyword in TOPIC_KEYWORDS)


OFF_TOPIC_MESSAGE = (
    "I don't have information on that yet, but I can help with questions "
    "about music, dance, acting, and art!"
)

_cleaned_names = chatbot_data["name"].astype(str).apply(
    lambda n: re.sub(r"[^a-z0-9\s]", " ", n.lower()).strip()
)


def find_exact_name_match(cleaned_message: str):
    best_match_index = None
    best_match_length = 0
    for idx, name in _cleaned_names.items():
        if not name:
            continue
        name_words = name.split()
        if all(word in cleaned_message for word in name_words):
            if len(name) > best_match_length:
                best_match_length = len(name)
                best_match_index = idx
    return best_match_index


@app.post("/chatbot", response_model=ChatOut)
def chatbot_reply(payload: ChatIn):
    if not payload.message or not payload.message.strip():
        raise HTTPException(status_code=400, detail="message cannot be empty")

    cleaned = clean_text(payload.message)
    if not cleaned:
        raise HTTPException(status_code=400, detail="message has no usable text")

    name_match_index = find_exact_name_match(cleaned)

    if name_match_index is not None:
        match = chatbot_data.iloc[name_match_index]
        words = str(match["text"]).split()
        excerpt = " ".join(words[:EXCERPT_WORD_COUNT])
        if len(words) > EXCERPT_WORD_COUNT:
            excerpt += "..."
        formatted_answer = f"Here's what I found on {match['name'].title()}: {excerpt}"
        return ChatOut(answer=formatted_answer, person_name=str(match["name"]).title(), confidence=1.0)

    if not is_on_topic(cleaned):
        return ChatOut(answer=OFF_TOPIC_MESSAGE, person_name="", confidence=0.0)

    user_vector = chatbot_vectorizer.transform([cleaned])
    similarities = cosine_similarity(user_vector, chatbot_bio_vectors)[0]
    best_index = similarities.argmax()
    best_score = float(similarities[best_index])

    if best_score < SIMILARITY_THRESHOLD:
        return ChatOut(answer=OFF_TOPIC_MESSAGE, person_name="", confidence=best_score)

    match = chatbot_data.iloc[best_index]
    words = str(match["text"]).split()
    excerpt = " ".join(words[:EXCERPT_WORD_COUNT])
    if len(words) > EXCERPT_WORD_COUNT:
        excerpt += "..."
    formatted_answer = f"Here's what I found on {match['name'].title()}: {excerpt}"

    return ChatOut(
        answer=formatted_answer,
        person_name=str(match["name"]).title(),
        confidence=round(best_score, 3),
    )