"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/Navbar";
import TalentChatbot from "@/components/chatbot/TalentChatbot";

type Comment = { id:string; userName:string; userAvatar:string; text:string; likes:number; postedAt:string; liked:boolean; };
type TalentDetail = { id:string; userName:string; userAvatar:string; category:string; title:string; description:string; mediaUrl:string; mediaType:"image"|"video"; likes:number; liked:boolean; views:number; location:string; uploadedAt:string; tags:string[]; };
type RelatedTalent = { id:string; title:string; userName:string; category:string; mediaUrl:string; likes:number; views:number; };

// 🆕 Feedback summary eke shape eka
type FeedbackData = {
  success: boolean;
  total_comments: number;
  positive: number;
  negative: number;
  neutral: number;
  positive_pct: number;
  negative_pct: number;
  neutral_pct: number;
  overall: string;
  summary_text?: string; // 🔧 add kළа - AI eken hadana natural-language summary eka
};

const CAT_COLOR: Record<string,string> = {
  Music:"#F0A500", Dance:"#E8607A", Acting:"#8B9AAB",
  "Visual Arts":"#6EE7B7", Comedy:"#FCD34D", Sports:"#F97316",
};

// 🆕 Overall verdict eka anuwa color/icon eka
const OVERALL_STYLE: Record<string, { color: string; bg: string; icon: string }> = {
  "Mostly Positive":  { color: "#4ADE80", bg: "rgba(74,222,128,0.1)",  icon: "🟢" },
  "Needs Attention":  { color: "#F87171", bg: "rgba(248,113,113,0.1)", icon: "🔴" },
  "Mixed / Neutral":  { color: "#FACC15", bg: "rgba(250,204,21,0.1)",  icon: "🟡" },
  "No Comments Yet":  { color: "#71717a", bg: "rgba(113,113,122,0.1)", icon: "⚪" },
};

const API_BASE = "http://localhost:8000/api";

function fmtNum(n:number){ return n>=1000?`${(n/1000).toFixed(1)}K`:String(n); }
function timeAgo(iso:string){
  const d=Math.floor((Date.now()-new Date(iso).getTime())/86400000);
  if(d<=0)return"Today"; if(d===1)return"Yesterday";
  if(d<7)return`${d}d ago`; if(d<30)return`${Math.floor(d/7)}w ago`;
  return`${Math.floor(d/30)}mo ago`;
}

// 🆕 Login token eka header ekata danawa (thiyenawa nam)
function authHeaders() {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/* ── VIDEO PLAYER ── */
function VideoPlayer({ src, poster, accent }: { src?: string; poster: string; accent: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying]   = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume]     = useState(1);
  const [muted, setMuted]       = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); }
    else          { v.pause(); setPlaying(false); }
  }
  function onTimeUpdate() {
    const v = videoRef.current;
    if (!v) return;
    setProgress((v.currentTime / v.duration) * 100);
  }
  function onLoadedMetadata() {
    const v = videoRef.current;
    if (v) setDuration(v.duration);
  }
  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const v = videoRef.current;
    if (!v) return;
    const rect = e.currentTarget.getBoundingClientRect();
    v.currentTime = ((e.clientX - rect.left) / rect.width) * v.duration;
  }
  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted; setMuted(v.muted);
  }
  function changeVolume(e: React.ChangeEvent<HTMLInputElement>) {
    const v = videoRef.current;
    if (!v) return;
    v.volume = Number(e.target.value); setVolume(Number(e.target.value));
  }
  function toggleFullscreen() {
    const container = videoRef.current?.parentElement?.parentElement;
    if (!container) return;
    if (!document.fullscreenElement) { container.requestFullscreen(); setFullscreen(true); }
    else { document.exitFullscreen(); setFullscreen(false); }
  }
  function fmt(s: number) {
    if (isNaN(s)) return "0:00";
    const m = Math.floor(s/60); const sec = Math.floor(s%60);
    return `${m}:${sec.toString().padStart(2,"0")}`;
  }

  return (
    <div className="relative w-full bg-black group/player" style={{ aspectRatio:"16/9" }}>
      {/* VIDEO or FALLBACK */}
      {src ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          className="w-full h-full object-cover"
          onTimeUpdate={onTimeUpdate}
          onLoadedMetadata={onLoadedMetadata}
          onEnded={() => setPlaying(false)}
          onClick={togglePlay}
          style={{ cursor:"pointer" }}
        />
      ) : (
        /* No video file yet — show poster + overlay message */
        <div className="relative w-full h-full">
          <img src={poster} alt="thumbnail" className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background:"rgba(0,0,0,0.55)" }}>
            <div
              onClick={togglePlay}
              className="flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 mb-3"
              style={{ width:72, height:72, background:accent, clipPath:"polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))" }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#0D0D0D"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <p style={{ fontFamily:"monospace", fontSize:11, color:"rgba(245,240,232,0.5)", letterSpacing:"0.15em" }}>
              VIDEO FILE NOT FOUND — add to /public/talents/videos/
            </p>
          </div>
        </div>
      )}

      {/* BIG PLAY/PAUSE overlay (only when video exists) */}
      {src && !playing && (
        <div
          className="absolute inset-0 flex items-center justify-center cursor-pointer"
          style={{ background:"rgba(0,0,0,0.35)" }}
          onClick={togglePlay}
        >
          <div
            className="flex items-center justify-center transition-transform duration-300 hover:scale-110"
            style={{ width:72, height:72, background:accent, clipPath:"polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))" }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#0D0D0D"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
      )}

      {/* CONTROLS BAR — show on hover */}
      {src && (
        <div
          className="absolute bottom-0 left-0 right-0 transition-all duration-300 opacity-0 group-hover/player:opacity-100"
          style={{ background:"linear-gradient(to top,rgba(0,0,0,0.9) 0%,transparent 100%)", padding:"32px 16px 12px" }}
        >
          {/* Progress bar */}
          <div
            className="w-full h-1 mb-3 cursor-pointer rounded-full"
            style={{ background:"rgba(255,255,255,0.2)" }}
            onClick={seek}
          >
            <div className="h-full rounded-full transition-all duration-100" style={{ width:`${progress}%`, background:accent }} />
          </div>

          {/* Controls row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Play/Pause */}
              <button onClick={togglePlay} style={{ background:"none", border:"none", cursor:"pointer", padding:0, color:"#F5F0E8" }}>
                {playing ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                )}
              </button>

              {/* Volume */}
              <button onClick={toggleMute} style={{ background:"none", border:"none", cursor:"pointer", padding:0, color:"#F5F0E8" }}>
                {muted || volume === 0 ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12A4.5 4.5 0 0014 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
                )}
              </button>
              <input
                type="range" min={0} max={1} step={0.05}
                value={muted ? 0 : volume}
                onChange={changeVolume}
                className="w-16 h-1 cursor-pointer accent-[#F0A500]"
                style={{ accentColor: accent }}
              />

              {/* Time */}
              <span style={{ fontFamily:"monospace", fontSize:11, color:"rgba(245,240,232,0.7)" }}>
                {fmt(videoRef.current?.currentTime ?? 0)} / {fmt(duration)}
              </span>
            </div>

            {/* Fullscreen */}
            <button onClick={toggleFullscreen} style={{ background:"none", border:"none", cursor:"pointer", padding:0, color:"#F5F0E8" }}>
              {fullscreen ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Accent bar */}
      <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3, background:`linear-gradient(to right,${accent},transparent)`, zIndex:10 }} />
    </div>
  );
}

/* ── PAGE ── */
export default function TalentDetailPage() {
  const params  = useParams();
  const id      = Array.isArray(params?.id) ? params.id[0] : (params?.id ?? "1");

  // 🆕 Database eken load karana state
  const [talent, setTalent] = useState<TalentDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [related, setRelated] = useState<RelatedTalent[]>([]);

  const [liked,        setLiked]        = useState(false);
  const [likeCount,    setLikeCount]    = useState(0);
  const [likeBusy,     setLikeBusy]     = useState(false);
  const [following,    setFollowing]    = useState(false); // 🔶 backend ekaka follow feature ekak nathi nisa local witharai
  const [comments,     setComments]     = useState<Comment[]>([]);
  const [commentInput, setCommentInput] = useState("");
  const [commentBusy,  setCommentBusy]  = useState(false);
  const [commentLikeBusy, setCommentLikeBusy] = useState<Record<string, boolean>>({});

  // 🆕 Feedback panel state
  const [feedbackOpen,    setFeedbackOpen]    = useState(false);
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackError,   setFeedbackError]   = useState<string | null>(null);
  const [feedbackData,    setFeedbackData]    = useState<FeedbackData | null>(null);

  const viewCounted = useRef(false); // video eka parak witharak view eka gananna
  const accent = talent ? (CAT_COLOR[talent.category] ?? "#F0A500") : "#F0A500";

  // 🆕 Talent + Comments + Related talents okkoma database eken fetch karanawa
  useEffect(() => {
    let cancelled = false;

    async function fetchAll() {
      setLoading(true);
      setError(null);
      try {
        const [talentRes, commentsRes, relatedRes] = await Promise.all([
          fetch(`${API_BASE}/talents/${id}`, { headers: authHeaders() }),
          fetch(`${API_BASE}/talents/${id}/comments`, { headers: authHeaders() }),
          fetch(`${API_BASE}/talents/published`, { headers: authHeaders() }),
        ]);

        if (!talentRes.ok) throw new Error("Talent not found.");
        const talentData = await talentRes.json();
        if (cancelled) return;

        const t: TalentDetail = talentData.talent;
        setTalent(t);
        setLiked(t.liked);
        setLikeCount(t.likes);

        if (commentsRes.ok) {
          const commentsData = await commentsRes.json();
          if (!cancelled) setComments(commentsData.comments || []);
        }

        if (relatedRes.ok) {
          const relatedData = await relatedRes.json();
          const list: RelatedTalent[] = (relatedData.talents || [])
            .filter((r: any) => String(r.id) !== String(id))
            .slice(0, 3);
          if (!cancelled) setRelated(list);
        }
      } catch (err) {
        console.error("Failed to load talent:", err);
        if (!cancelled) setError("Couldn't load this talent. It may have been removed.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchAll();
    viewCounted.current = false; // id wenas unoth aye view count karanna puluwan wenna one
    return () => { cancelled = true; };
  }, [id]);

  // 🆕 Video eka play karama (parak witharak) view count eka backend ekata yawanawa
  function handleVideoPlay() {
    if (viewCounted.current) return;
    viewCounted.current = true;

    fetch(`${API_BASE}/talents/${id}/view`, { method: "POST", headers: authHeaders() })
      .then(res => res.json())
      .then(data => {
        if (data?.views !== undefined) {
          setTalent(prev => (prev ? { ...prev, views: data.views } : prev));
        }
      })
      .catch(err => console.error("View count failed:", err));
  }

  // 🆕 Like eka database ekata save/remove karanawa
  async function toggleLike() {
    if (likeBusy) return;
    const token = localStorage.getItem("token");
    if (!token) { alert("Please log in to like this talent."); return; }

    setLikeBusy(true);
    setLiked(p => !p);
    setLikeCount(p => (liked ? p - 1 : p + 1));

    try {
      const res = await fetch(`${API_BASE}/talents/${id}/like`, { method: "POST", headers: authHeaders() });
      const data = await res.json();
      if (data?.success) {
        setLiked(data.liked);
        setLikeCount(data.likes);
      }
    } catch (err) {
      console.error("Like failed:", err);
      setLiked(p => !p);
      setLikeCount(p => (liked ? p + 1 : p - 1));
    } finally {
      setLikeBusy(false);
    }
  }

  // 🆕 Comment ekakata like ekak
  async function toggleCommentLike(cid: string) {
    const token = localStorage.getItem("token");
    if (!token) { alert("Please log in to like comments."); return; }
    if (commentLikeBusy[cid]) return;

    setCommentLikeBusy(p => ({ ...p, [cid]: true }));
    try {
      const res = await fetch(`${API_BASE}/comments/${cid}/like`, { method: "POST", headers: authHeaders() });
      const data = await res.json();
      if (data?.success) {
        setComments(prev => prev.map(c => c.id === cid ? { ...c, liked: data.liked, likes: data.likes } : c));
      }
    } catch (err) {
      console.error("Comment like failed:", err);
    } finally {
      setCommentLikeBusy(p => ({ ...p, [cid]: false }));
    }
  }

  // 🆕 Alut comment ekak database ekata save karanawa
  async function submitComment(e: React.FormEvent) {
    e.preventDefault();
    if (!commentInput.trim() || commentBusy) return;

    const token = localStorage.getItem("token");
    if (!token) { alert("Please log in to comment."); return; }

    setCommentBusy(true);
    try {
      const res = await fetch(`${API_BASE}/talents/${id}/comments`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ comment: commentInput.trim() }),
      });
      const data = await res.json();

      if (res.ok && data?.success) {
        setComments(p => [data.comment, ...p]);
        setCommentInput("");
      } else {
        alert(data?.errors?.comment?.[0] || "Failed to post comment.");
      }
    } catch (err) {
      console.error("Comment submit failed:", err);
      alert("Network error while posting comment.");
    } finally {
      setCommentBusy(false);
    }
  }

  // 🆕 Feedback (AI sentiment summary) eka fetch karala modal eka open karanawa
  async function fetchFeedback() {
    setFeedbackOpen(true);
    setFeedbackLoading(true);
    setFeedbackError(null);

    const token = localStorage.getItem("token");
    if (!token) {
      setFeedbackLoading(false);
      setFeedbackError("Please log in to view feedback.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/talents/${id}/feedback`, { headers: authHeaders() });
      if (!res.ok) throw new Error("Failed to load feedback");
      const data = await res.json();
      setFeedbackData(data);
    } catch (err) {
      console.error("Feedback fetch failed:", err);
      setFeedbackError("Feedback eka load wenne nathuwa giya. AI service eka run wenawada balanna.");
    } finally {
      setFeedbackLoading(false);
    }
  }

  /* ── Loading / Error states ── */
  if (loading) {
    return (
      <div style={{ background:"#0D0D0D", color:"#F0A500", minHeight:"100vh" }} className="flex items-center justify-center font-mono text-xs uppercase tracking-widest">
        Loading talent...
      </div>
    );
  }

  if (error || !talent) {
    return (
      <div style={{ background:"#0D0D0D", color:"#888" }} className="min-h-screen flex flex-col items-center justify-center gap-4 font-mono text-xs uppercase tracking-widest text-center px-4">
        <span className="text-3xl">🎭</span>
        <p>{error || "Talent not found."}</p>
        <Link href="/talent" className="px-4 py-2" style={{ background:"#F0A500", color:"#0D0D0D" }}>Back to Talents</Link>
      </div>
    );
  }

  // 🆕 Feedback modal ekata style eka
  const feedbackStyle = feedbackData ? OVERALL_STYLE[feedbackData.overall] ?? OVERALL_STYLE["No Comments Yet"] : null;

  return (
    <div style={{ background:"#0D0D0D", color:"#F5F0E8", minHeight:"100vh", fontFamily:"'Inter',sans-serif" }}>
      <HeaderNavigation />

      <div style={{ maxWidth:1280, margin:"0 auto", padding:"100px 24px 0" }}>
        <Link href="/talent" className="inline-flex items-center gap-2 no-underline transition-opacity hover:opacity-60"
          style={{ fontFamily:"monospace", fontSize:11, color:"#555", letterSpacing:"0.2em", textTransform:"uppercase" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          All Talents
        </Link>
      </div>

      <div style={{ maxWidth:1280, margin:"0 auto", padding:"28px 24px 96px" }}>
        <div className="flex flex-col lg:flex-row">

          {/* LEFT */}
          <div className="flex-1 min-w-0 lg:pr-10">

            {/* MEDIA */}
            {talent.mediaType === "video" ? (
              <div onClickCapture={handleVideoPlay}>
                {/* 🆕 mediaUrl ekama poster ekatath video ekatath denawa - backend eke wenama thumbnail column ekak nathi nisa */}
                <VideoPlayer src={talent.mediaUrl} poster={talent.mediaUrl} accent={accent} />
              </div>
            ) : (
              <div style={{ aspectRatio:"16/9", position:"relative" }}>
                <img src={talent.mediaUrl} alt={talent.title} className="w-full h-full object-cover" />
                <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3, background:`linear-gradient(to right,${accent},transparent)` }} />
              </div>
            )}

            {/* TITLE + ACTIONS */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 py-6" style={{ borderBottom:"1px solid #1A1A1A" }}>
              <div className="flex-1 min-w-0">
                <div className="inline-block mb-3 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider" style={{ background:accent, color:"#0D0D0D" }}>{talent.category}</div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase leading-tight" style={{ color:"#F5F0E8", letterSpacing:"-0.02em" }}>{talent.title}</h1>
                <div className="flex flex-wrap items-center gap-4 mt-2">
                  {[`📍 ${talent.location}`, timeAgo(talent.uploadedAt), `${fmtNum(talent.views)} views`].map(s=>(
                    <span key={s} style={{ fontFamily:"monospace", fontSize:11, color:"#555" }}>{s}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={toggleLike} disabled={likeBusy} className="flex items-center gap-2 px-4 py-2.5 transition-all duration-200 disabled:opacity-60"
                  style={{ background:liked?accent:"transparent", border:`1px solid ${liked?accent:"#2A2A2A"}`, color:liked?"#0D0D0D":"#888", fontSize:12, fontWeight:900, fontFamily:"monospace", cursor:likeBusy?"wait":"pointer" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill={liked?"#0D0D0D":"none"} stroke={liked?"#0D0D0D":"#888"} strokeWidth="2">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                  {fmtNum(likeCount)}
                </button>

                {/* 🆕 Feedback button */}
                <button onClick={fetchFeedback} className="flex items-center gap-2 px-4 py-2.5 transition-all duration-200"
                  style={{ background:"transparent", border:"1px solid #2A2A2A", color:"#888", fontSize:12, fontWeight:900, fontFamily:"monospace", cursor:"pointer" }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = "#444")}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = "#2A2A2A")}
                >
                  💬 Feedback
                </button>
              </div>
            </div>

            {/* CREATOR */}
            <div className="flex items-center justify-between py-5" style={{ borderBottom:"1px solid #1A1A1A" }}>
              <div className="flex items-center gap-3">
                <div className="overflow-hidden rounded-full flex-shrink-0" style={{ width:48, height:48, border:`2px solid ${accent}` }}>
                  <img src={talent.userAvatar} alt={talent.userName} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-black text-sm uppercase tracking-wide" style={{ color:"#F5F0E8" }}>{talent.userName}</div>
                </div>
              </div>
              {/* 🔶 Follow eka backend ekaka save wenne nathi nisa UI ekama thiyenawa (local witharai) */}
              <button onClick={()=>setFollowing(p=>!p)} className="px-5 py-2 text-xs font-black uppercase tracking-wider transition-all duration-200"
                style={{ background:following?"transparent":accent, color:following?"#888":"#0D0D0D", border:`1px solid ${following?"#2A2A2A":accent}`, cursor:"pointer" }}>
                {following?"Following ✓":"Follow"}
              </button>
            </div>

            {/* DESCRIPTION */}
            <div className="py-6" style={{ borderBottom:"1px solid #1A1A1A" }}>
              <p className="text-sm font-light leading-relaxed" style={{ color:"#8B9AAB", maxWidth:680 }}>{talent.description}</p>
              {talent.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-5">
                  {talent.tags.map(tag=>(
                    <span key={tag} className="text-[10px] font-mono uppercase tracking-widest px-3 py-1" style={{ background:"#161616", border:"1px solid #222", color:"#555" }}>#{tag}</span>
                  ))}
                </div>
              )}
            </div>

            {/* COMMENTS — WHITE */}
            <div className="mt-8 p-6 sm:p-8" style={{ background:"#F5F0E8" }}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-black uppercase tracking-tight" style={{ color:"#0D0D0D", letterSpacing:"-0.02em" }}>{comments.length} Comments</h2>
                <div style={{ width:32, height:2, background:accent }} />
              </div>
              <form onSubmit={submitComment} className="mb-8">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 rounded-full overflow-hidden" style={{ width:38, height:38, background:"#E0DBD3", border:"2px solid #D0CCC4" }}>
                    <img src="/avatars/default.webp" alt="You" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col gap-2">
                    <textarea value={commentInput} onChange={e=>setCommentInput(e.target.value)}
                      placeholder="Drop your thoughts on the stage..." rows={3}
                      className="w-full resize-none outline-none text-sm font-light leading-relaxed p-3"
                      style={{ background:"#EEEAE4", border:"1px solid #D8D4CE", color:"#0D0D0D", fontFamily:"'Inter',sans-serif", transition:"border-color 0.2s" }}
                      onFocus={e=>(e.target.style.borderColor=accent)} onBlur={e=>(e.target.style.borderColor="#D8D4CE")} />
                    <div className="flex justify-end">
                      <button type="submit" disabled={!commentInput.trim() || commentBusy} className="px-5 py-2 text-xs font-black uppercase tracking-wider"
                        style={{ background:commentInput.trim()?accent:"#D8D4CE", color:commentInput.trim()?"#0D0D0D":"#999", border:"none", cursor:commentInput.trim() && !commentBusy?"pointer":"not-allowed", clipPath:"polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px))" }}>
                        {commentBusy ? "Posting..." : "Post Comment"}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
              <div className="flex flex-col">
                {comments.length === 0 && (
                  <p className="text-sm font-light py-6 text-center" style={{ color:"#999" }}>Be the first to comment on this act.</p>
                )}
                {comments.map((c,idx)=>(
                  <div key={c.id} className="flex gap-3 py-5" style={{ borderTop:idx===0?"none":"1px solid #E0DBD3" }}>
                    <div className="flex-shrink-0 rounded-full overflow-hidden" style={{ width:36, height:36, border:"1px solid #D0CCC4" }}>
                      <img src={c.userAvatar} alt={c.userName} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                        <span className="text-xs font-black uppercase tracking-wide" style={{ color:"#0D0D0D" }}>{c.userName}</span>
                        <span style={{ fontFamily:"monospace", fontSize:10, color:"#AAA" }}>{timeAgo(c.postedAt)}</span>
                      </div>
                      <p className="text-sm font-light leading-relaxed mb-3" style={{ color:"#3A3A3A" }}>{c.text}</p>
                      <button onClick={()=>toggleCommentLike(c.id)} disabled={commentLikeBusy[c.id]} className="flex items-center gap-1.5" style={{ background:"none", border:"none", cursor:commentLikeBusy[c.id]?"wait":"pointer", padding:0 }}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill={c.liked?accent:"none"} stroke={c.liked?accent:"#AAA"} strokeWidth="2">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        <span style={{ fontFamily:"monospace", fontSize:11, color:c.liked?accent:"#AAA" }}>{c.likes}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="w-full lg:w-80 flex-shrink-0 mt-10 lg:mt-0" style={{ borderLeft:"1px solid #1A1A1A", paddingLeft:32 }}>
            <div className="p-6 mb-6" style={{ background:"#111111", border:"1px solid #1E1E1E" }}>
              <div style={{ fontFamily:"monospace", fontSize:10, color:"#555", letterSpacing:"0.3em", textTransform:"uppercase", marginBottom:16 }}>Performance Stats</div>
              <div className="grid grid-cols-2 gap-4 text-center">
                {[{v:fmtNum(likeCount),l:"Likes"},{v:fmtNum(talent.views),l:"Views"}].map(({v,l})=>(
                  <div key={l}><div className="text-xl font-black" style={{ color:"#F5F0E8" }}>{v}</div><div style={{ fontFamily:"monospace", fontSize:9, color:"#555", letterSpacing:"0.2em", textTransform:"uppercase", marginTop:2 }}>{l}</div></div>
                ))}
              </div>
              <div className="mt-5">
                <div className="flex justify-between mb-1">
                  <span style={{ fontFamily:"monospace", fontSize:9, color:"#555", textTransform:"uppercase", letterSpacing:"0.2em" }}>Engagement</span>
                  <span style={{ fontFamily:"monospace", fontSize:9, color:accent }}>{talent.views > 0 ? ((likeCount/talent.views)*100).toFixed(1) : "0.0"}%</span>
                </div>
                <div style={{ height:2, background:"#1E1E1E" }}>
                  <div style={{ height:"100%", background:accent, width:`${talent.views > 0 ? Math.min((likeCount/talent.views)*1000,100) : 0}%`, transition:"width 0.5s ease" }} />
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-4" style={{ borderBottom:"1px solid #1A1A1A", paddingBottom:12 }}>
                <span style={{ fontFamily:"monospace", fontSize:10, color:"#555", letterSpacing:"0.3em", textTransform:"uppercase" }}>More Talent</span>
                <Link href="/talents" className="no-underline hover:opacity-70" style={{ fontFamily:"monospace", fontSize:10, color:accent, letterSpacing:"0.15em", textTransform:"uppercase" }}>View All →</Link>
              </div>
              <div className="flex flex-col gap-4">
                {related.length === 0 && (
                  <p style={{ fontFamily:"monospace", fontSize:11, color:"#555" }}>No related talents yet.</p>
                )}
                {related.map(r=>{
                  const rA=CAT_COLOR[r.category]??"#F0A500";
                  return (
                    <Link key={r.id} href={`/talent/${r.id}`} className="flex gap-3 no-underline group">
                      <div className="flex-shrink-0 relative overflow-hidden" style={{ width:80, height:60 }}>
                        <img src={r.mediaUrl} alt={r.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute top-0 left-0 px-1.5 py-0.5" style={{ background:rA, fontSize:8, fontWeight:900, color:"#0D0D0D", textTransform:"uppercase" }}>{r.category}</div>
                      </div>
                      <div className="flex-1 min-w-0 py-0.5">
                        <div className="text-xs font-black uppercase leading-tight truncate mb-1 group-hover:text-[#F0A500] transition-colors" style={{ color:"#F5F0E8" }}>{r.title}</div>
                        <div style={{ fontFamily:"monospace", fontSize:10, color:"#555" }}>{r.userName}</div>
                        <div className="flex items-center gap-3 mt-1">
                          <span style={{ fontFamily:"monospace", fontSize:9, color:"#444" }}>♥ {fmtNum(r.likes)}</span>
                          <span style={{ fontFamily:"monospace", fontSize:9, color:"#444" }}>{fmtNum(r.views)} views</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
            <div className="mt-8 p-6" style={{ background:accent }}>
              <div className="text-xs font-black uppercase tracking-wider mb-1" style={{ color:"#0D0D0D", opacity:0.6 }}>Got Talent?</div>
              <div className="text-xl font-black uppercase leading-tight mb-4" style={{ color:"#0D0D0D", letterSpacing:"-0.02em" }}>Claim Your Stage.</div>
              <Link href="/upload" className="inline-block px-4 py-2.5 text-xs font-black uppercase tracking-wider no-underline"
                style={{ background:"#0D0D0D", color:accent, clipPath:"polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 14px))" }}>
                Upload Now →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 🆕 FEEDBACK MODAL */}
      {feedbackOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background:"rgba(0,0,0,0.7)", backdropFilter:"blur(4px)" }}
          onClick={() => setFeedbackOpen(false)}
        >
          <div
            className="w-full max-w-sm relative p-6"
            style={{ background:"#111214", border:"1px solid #1E1E1E" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setFeedbackOpen(false)}
              className="absolute top-3 right-3 text-sm"
              style={{ background:"none", border:"none", color:"#555", cursor:"pointer" }}
            >
              ✕
            </button>

            <h3 className="text-sm font-black uppercase tracking-wide mb-4" style={{ color:"#F5F0E8" }}>
              Comment Feedback
            </h3>

            {feedbackLoading && (
              <p style={{ fontFamily:"monospace", fontSize:11, color:"#555" }} className="py-6 text-center">
                Analyzing comments...
              </p>
            )}

            {feedbackError && (
              <p style={{ fontFamily:"monospace", fontSize:11, color:"#F87171" }} className="py-6 text-center">
                {feedbackError}
              </p>
            )}

            {!feedbackLoading && !feedbackError && feedbackData && (
              <div className="space-y-4">
                {/* Overall verdict */}
                <div
                  className="flex items-center gap-2 px-3 py-2.5"
                  style={{ background: feedbackStyle?.bg, color: feedbackStyle?.color, fontFamily:"monospace", fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em" }}
                >
                  <span>{feedbackStyle?.icon}</span>
                  <span>{feedbackData.overall}</span>
                  <span style={{ marginLeft:"auto", color:"#555", textTransform:"none", fontWeight:400 }}>
                    {feedbackData.total_comments} comment{feedbackData.total_comments !== 1 ? "s" : ""}
                  </span>
                </div>

                {/* 🆕 AI-generated natural language summary */}
                {feedbackData.summary_text && (
                  <p
                    className="text-sm font-light leading-relaxed"
                    style={{ color: "#B8B4AC" }}
                  >
                    {feedbackData.summary_text}
                  </p>
                )}

                {/* Breakdown bars */}
                {feedbackData.total_comments > 0 && (
                  <div className="space-y-3">
                    {[
                      { label: "Positive", pct: feedbackData.positive_pct, count: feedbackData.positive, color: "#4ADE80" },
                      { label: "Neutral",  pct: feedbackData.neutral_pct,  count: feedbackData.neutral,  color: "#FACC15" },
                      { label: "Negative", pct: feedbackData.negative_pct, count: feedbackData.negative, color: "#F87171" },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="flex justify-between mb-1" style={{ fontFamily:"monospace", fontSize:10, color:"#555", textTransform:"uppercase", letterSpacing:"0.15em" }}>
                          <span>{row.label}</span>
                          <span>{row.pct}% ({row.count})</span>
                        </div>
                        <div style={{ height:4, background:"#1E1E1E" }}>
                          <div style={{ height:"100%", width:`${row.pct}%`, background:row.color, transition:"width 0.5s ease" }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
      <TalentChatbot/>
    </div>
  );
}