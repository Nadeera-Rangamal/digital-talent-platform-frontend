"""
Talent Platform - Entertainment Knowledge Chatbot Training
Datasets:
  1. data/people_wiki.csv          - Wikipedia biographies of ~59,000 notable people (global)
  2. data/sri_lankan_artists.csv   - Curated bios of Sri Lankan actors, singers, dancers, artists

This is a RETRIEVAL-based chatbot, not a generative one.
It does not "predict" or "classify" anything - instead it:
  1. Filters the global dataset down to people whose biography mentions a
     performing-arts occupation, then combines it with the Sri Lankan dataset
  2. Converts a SHORT version (intro / full text) of every biography into a
     TF-IDF vector (a "fingerprint" of its words)
  3. When a user asks something, converts their question into a vector the same way
  4. Finds the biography whose vector is closest (cosine similarity) to the user's question
  5. Returns a readable excerpt of that person's biography as the answer

This approach is the correct tool for this job because we are SEARCHING existing
data, not generating new text or classifying into fixed categories - so a
classifier or RNN would be the wrong tool here.

Run with: python train_chatbot.py
"""

import re
import pandas as pd
import joblib
from sklearn.feature_extraction.text import TfidfVectorizer

# ── 1. Load and filter the GLOBAL Wikipedia people dataset ─────
global_df = pd.read_csv("data/people_wiki.csv")
global_df.columns = [c.strip() for c in global_df.columns]
global_df = global_df.dropna(subset=["name", "text"])

print(f"Global dataset rows loaded: {len(global_df)}")

RELEVANT_KEYWORDS = [
    "singer", "songwriter", "musician", "composer", "band member",
    "rapper", "dj ", "record producer",
    "dancer", "choreographer", "ballet", "ballroom dance",
    "actor", "actress", "film director", "hollywood", "screen actor",
    "artist", "painter", "sculptor", "illustrator",
    "comedian", "theatre", "theater", "playwright", "broadway",
    "television personality", "entertainer", "performer",
]

def is_relevant_bio(text: str) -> bool:
    text_lower = str(text).lower()
    return any(keyword in text_lower for keyword in RELEVANT_KEYWORDS)

global_df["is_relevant"] = global_df["text"].apply(is_relevant_bio)
global_filtered = global_df[global_df["is_relevant"]][["name", "text"]].copy()

print(f"Global rows after filtering to performing-arts people: {len(global_filtered)}")

# ── 2. Load the curated SRI LANKAN artists dataset ──────────────
sl_df = pd.read_csv("data/sri_lankan_artists.csv")
sl_df.columns = [c.strip() for c in sl_df.columns]
sl_df = sl_df.dropna(subset=["name", "text"])
sl_filtered = sl_df[["name", "text"]].copy()

print(f"Sri Lankan artists loaded: {len(sl_filtered)}")

# ── 3. Combine both datasets into one knowledge base ────────────
# 🔧 pd.concat merges the two DataFrames into a single one, so the chatbot
# searches across BOTH the global Wikipedia bios and the Sri Lankan artists
# as one combined knowledge base - no separate logic needed at query time.
combined_df = pd.concat([global_filtered, sl_filtered], ignore_index=True)
combined_df = combined_df.drop_duplicates(subset=["name"]).reset_index(drop=True)

print(f"\nCombined knowledge base (before cleaning): {len(combined_df)} people")

# ── 4. Clean the biography text ─────────────────────────────────
def clean_text(text: str) -> str:
    text = str(text).lower()
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text

combined_df["clean_text"] = combined_df["text"].apply(clean_text)
combined_df = combined_df[combined_df["clean_text"].str.strip() != ""]
combined_df = combined_df.reset_index(drop=True)

# Build a SHORT version (first ~100 words) of each biography for vectorizing -
# this keeps documents short so a short user query gets a much stronger match.
INTRO_WORD_COUNT = 100

def get_intro(text: str) -> str:
    words = text.split()
    return " ".join(words[:INTRO_WORD_COUNT])

combined_df["intro_text"] = combined_df["clean_text"].apply(get_intro)

print(f"Final chatbot knowledge base size: {len(combined_df)} biographies")

# ── 5. Build the TF-IDF vectorizer over the SHORT intros only ──
print("\nBuilding TF-IDF vectors for the knowledge base... (this may take a minute)")
vectorizer = TfidfVectorizer(
    max_features=40000,
    ngram_range=(1, 2),
    stop_words="english",
    min_df=2,
    sublinear_tf=True,
)
bio_vectors = vectorizer.fit_transform(combined_df["intro_text"])

# ── 6. Save everything the chatbot needs at inference time ─────
joblib.dump(vectorizer, "chatbot_vectorizer.joblib")
joblib.dump(bio_vectors, "chatbot_question_vectors.joblib")
joblib.dump(
    combined_df[["name", "text"]].reset_index(drop=True),
    "chatbot_data.joblib",
)

print("\nSaved: chatbot_vectorizer.joblib, chatbot_question_vectors.joblib, chatbot_data.joblib")
print("\n✅ Chatbot knowledge base is ready (global + Sri Lankan artists combined).")