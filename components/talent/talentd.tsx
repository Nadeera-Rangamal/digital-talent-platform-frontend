"use client";
import React, { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import HeaderNavigation from "../layout/Navbar";
import Footer from "../layout/Footer";

/* ─────────────────────────────────────────────────────
   TYPES
───────────────────────────────────────────────────── */
type Comment = {
  id: string;
  userName: string;
  userAvatar: string;
  text: string;
  likes: number;
  postedAt: string;
  liked: boolean;
};

type TalentDetail = {
  id: string;
  userName: string;
  userAvatar: string;
  category: string;
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  likes: number;
  liked: boolean;
  views: number;
  location: string;
  uploadedAt: string;
  tags: string[];
};

const CAT_COLOR: Record<string, string> = {
  Music: "#F0A500", Dance: "#E8607A", Acting: "#8B9AAB",
  "Visual Arts": "#6EE7B7", Comedy: "#FCD34D", Sports: "#F97316",
};

const API_BASE = "http://localhost:8000/api";

/* ─────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────── */
function fmtNum(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n);
}
function timeAgo(iso: string) {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (d <= 0) return "Today";
  if (d === 1) return "Yesterday";
  if (d < 7) return `${d}d ago`;
  if (d < 30) return `${Math.floor(d / 7)}w ago`;
  return `${Math.floor(d / 30)}mo ago`;
}

function authHeaders() {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/* ─────────────────────────────────────────────────────
   PAGE
───────────────────────────────────────────────────── */
export default function TalentDetailPage() {
  const params = useParams();
  const talentId = params?.id as string;

  const [talent, setTalent] = useState<TalentDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [likeBusy, setLikeBusy] = useState(false);

  const [comments, setComments] = useState<Comment[]>([]);
  const [commentInput, setCommentInput] = useState("");
  const [commentBusy, setCommentBusy] = useState(false);
  const [commentLikeBusy, setCommentLikeBusy] = useState<Record<string, boolean>>({});

  const viewCounted = useRef(false); // video ekak parak witharak view eka gananna
  const accent = talent ? CAT_COLOR[talent.category] ?? "#F0A500" : "#F0A500";

  /* ── Talent + Comments load karanawa database eken ── */
  useEffect(() => {
    if (!talentId) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [talentRes, commentsRes] = await Promise.all([
          fetch(`${API_BASE}/talents/${talentId}`, { headers: authHeaders() }),
          fetch(`${API_BASE}/talents/${talentId}/comments`, { headers: authHeaders() }),
        ]);

        if (!talentRes.ok) throw new Error("Talent not found.");

        const talentData = await talentRes.json();
        const t: TalentDetail = talentData.talent;
        setTalent(t);
        setLiked(t.liked);
        setLikeCount(t.likes);

        if (commentsRes.ok) {
          const commentsData = await commentsRes.json();
          setComments(commentsData.comments || []);
        }
      } catch (err) {
        console.error("Failed to load talent:", err);
        setError("Couldn't load this talent. It may have been removed.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [talentId]);

  /* ── Video play kalama (parak witharak) view count eka backend ekata send karanawa ── */
  function handleVideoPlay() {
    if (viewCounted.current || !talentId) return;
    viewCounted.current = true;

    fetch(`${API_BASE}/talents/${talentId}/view`, {
      method: "POST",
      headers: authHeaders(),
    })
      .then(res => res.json())
      .then(data => {
        if (data?.views !== undefined) {
          setTalent(prev => (prev ? { ...prev, views: data.views } : prev));
        }
      })
      .catch(err => console.error("View count failed:", err));
  }

  /* ── Like eka database ekata save/remove karanawa ── */
  async function handleLike() {
    if (!talentId || likeBusy) return;
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in to like this talent.");
      return;
    }

    // optimistic update - UI eka wega wenas wenawa, backend eken confirm wenakota fix wenawa
    setLikeBusy(true);
    setLiked(p => !p);
    setLikeCount(p => (liked ? p - 1 : p + 1));

    try {
      const res = await fetch(`${API_BASE}/talents/${talentId}/like`, {
        method: "POST",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (data?.success) {
        setLiked(data.liked);
        setLikeCount(data.likes);
      }
    } catch (err) {
      console.error("Like failed:", err);
      // fail unoth pahala thiyena state eka wenas karala denawa
      setLiked(p => !p);
      setLikeCount(p => (liked ? p + 1 : p - 1));
    } finally {
      setLikeBusy(false);
    }
  }

  /* ── Comment ekakata like ekak ── */
  async function handleCommentLike(commentId: string) {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in to like comments.");
      return;
    }
    if (commentLikeBusy[commentId]) return;

    setCommentLikeBusy(p => ({ ...p, [commentId]: true }));

    try {
      const res = await fetch(`${API_BASE}/comments/${commentId}/like`, {
        method: "POST",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (data?.success) {
        setComments(prev =>
          prev.map(c => (c.id === commentId ? { ...c, liked: data.liked, likes: data.likes } : c))
        );
      }
    } catch (err) {
      console.error("Comment like failed:", err);
    } finally {
      setCommentLikeBusy(p => ({ ...p, [commentId]: false }));
    }
  }

  /* ── Alut comment ekak database ekata save karanawa ── */
  async function handleCommentSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!commentInput.trim() || !talentId || commentBusy) return;

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in to comment.");
      return;
    }

    setCommentBusy(true);
    try {
      const res = await fetch(`${API_BASE}/talents/${talentId}/comments`, {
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

  /* ── Loading state ── */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center font-mono text-xs uppercase tracking-widest" style={{ background: "#0D0D0D", color: "#F0A500" }}>
        Loading talent...
      </div>
    );
  }

  /* ── Error / Not found state ── */
  if (error || !talent) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 font-mono text-xs uppercase tracking-widest text-center px-4" style={{ background: "#0D0D0D", color: "#888" }}>
        <span className="text-3xl">🎭</span>
        <p>{error || "Talent not found."}</p>
        <Link href="/talents" className="px-4 py-2" style={{ background: "#F0A500", color: "#0D0D0D" }}>
          Back to Talents
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen antialiased" style={{ background: "#0D0D0D", color: "#F5F0E8", fontFamily: "'Inter', sans-serif" }}>
      <HeaderNavigation />

      {/* ══════════════════════════════════════════
          BACK BREADCRUMB
      ══════════════════════════════════════════ */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 24px 0" }}>
        <Link
          href="/talents"
          className="inline-flex items-center gap-2 no-underline transition-opacity hover:opacity-70"
          style={{ fontFamily: "monospace", fontSize: 11, color: "#555", letterSpacing: "0.2em", textTransform: "uppercase" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
          Back to Talents
        </Link>
      </div>

      {/* ══════════════════════════════════════════
          MAIN LAYOUT — 2 column on desktop
      ══════════════════════════════════════════ */}
      <div
        className="flex flex-col lg:flex-row gap-0"
        style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 24px 96px" }}
      >

        {/* ── LEFT: Media + Info + Comments ── */}
        <div className="flex-1 min-w-0 lg:pr-10">

          {/* ── MEDIA PLAYER ── */}
          <div
            className="relative overflow-hidden w-full"
            style={{ background: "#000", borderRadius: 0 }}
          >
            {talent.mediaType === "video" ? (
              <div className="relative" style={{ aspectRatio: "16/9" }}>
                <video
                  src={talent.mediaUrl}
                  controls
                  playsInline
                  onPlay={handleVideoPlay}
                  className="w-full h-full object-cover bg-black"
                />
              </div>
            ) : (
              <div style={{ aspectRatio: "16/9" }}>
                <img src={talent.mediaUrl} alt={talent.title} className="w-full h-full object-cover" />
              </div>
            )}

            {/* Accent bar bottom */}
            <div style={{ height: 3, background: `linear-gradient(to right, ${accent}, transparent)` }} />
          </div>

          {/* ── TITLE + ACTIONS STRIP ── */}
          <div
            className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 py-6"
            style={{ borderBottom: "1px solid #1A1A1A" }}
          >
            <div className="flex-1 min-w-0">
              {/* Category pill */}
              <div className="inline-block mb-3 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
                style={{ background: accent, color: "#0D0D0D" }}>
                {talent.category}
              </div>
              <h1
                className="text-xl sm:text-2xl lg:text-3xl font-black uppercase leading-tight tracking-tight"
                style={{ color: "#F5F0E8", letterSpacing: "-0.02em" }}
              >
                {talent.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <span style={{ fontFamily: "monospace", fontSize: 11, color: "#555" }}>
                  📍 {talent.location}
                </span>
                <span style={{ fontFamily: "monospace", fontSize: 11, color: "#555" }}>
                  {timeAgo(talent.uploadedAt)}
                </span>
                <span style={{ fontFamily: "monospace", fontSize: 11, color: "#555" }}>
                  {fmtNum(talent.views)} views
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Like */}
              <button
                onClick={handleLike}
                disabled={likeBusy}
                className="flex items-center gap-2 transition-all duration-200 px-4 py-2.5 disabled:opacity-60"
                style={{
                  background: liked ? accent : "transparent",
                  border: `1px solid ${liked ? accent : "#2A2A2A"}`,
                  color: liked ? "#0D0D0D" : "#888",
                  fontSize: 12, fontWeight: 900, fontFamily: "monospace",
                  cursor: likeBusy ? "wait" : "pointer",
                  transform: liked ? "scale(1.04)" : "scale(1)",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill={liked ? "#0D0D0D" : "none"} stroke={liked ? "#0D0D0D" : "#888"} strokeWidth="2">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                {fmtNum(likeCount)}
              </button>
            </div>
          </div>

          {/* ── CREATOR ROW ── */}
          <div
            className="flex items-center justify-between py-5"
            style={{ borderBottom: "1px solid #1A1A1A" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="overflow-hidden rounded-full flex-shrink-0"
                style={{ width: 48, height: 48, border: `2px solid ${accent}` }}
              >
                <img src={talent.userAvatar} alt={talent.userName} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-black text-sm uppercase tracking-wide" style={{ color: "#F5F0E8" }}>
                  {talent.userName}
                </div>
              </div>
            </div>
          </div>

          {/* ── DESCRIPTION ── */}
          <div className="py-6" style={{ borderBottom: "1px solid #1A1A1A" }}>
            <p className="text-sm font-light leading-relaxed" style={{ color: "#8B9AAB", maxWidth: 680 }}>
              {talent.description}
            </p>
            {/* Tags */}
            {talent.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-5">
                {talent.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono uppercase tracking-widest px-3 py-1"
                    style={{ background: "#161616", border: "1px solid #222", color: "#555" }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* ══════════════════════════════════════════
              COMMENTS SECTION  — WHITE PANEL
          ══════════════════════════════════════════ */}
          <div
            className="mt-8 p-6 sm:p-8"
            style={{ background: "#F5F0E8" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2
                className="text-lg font-black uppercase tracking-tight"
                style={{ color: "#0D0D0D", letterSpacing: "-0.02em" }}
              >
                {comments.length} Comments
              </h2>
              <div style={{ width: 32, height: 2, background: accent }} />
            </div>

            {/* Comment input */}
            <form onSubmit={handleCommentSubmit} className="mb-8">
              <div className="flex gap-3">
                <div
                  className="flex-shrink-0 rounded-full overflow-hidden"
                  style={{ width: 38, height: 38, background: "#E0DBD3", border: "2px solid #D0CCC4" }}
                >
                  <img src="/avatars/default.webp" alt="You" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <textarea
                    value={commentInput}
                    onChange={e => setCommentInput(e.target.value)}
                    placeholder="Drop your thoughts on the stage..."
                    rows={3}
                    className="w-full resize-none outline-none text-sm font-light leading-relaxed p-3"
                    style={{
                      background: "#EEEAE4",
                      border: "1px solid #D8D4CE",
                      color: "#0D0D0D",
                      fontFamily: "'Inter', sans-serif",
                    }}
                    onFocus={e => (e.target.style.borderColor = accent)}
                    onBlur={e  => (e.target.style.borderColor = "#D8D4CE")}
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={!commentInput.trim() || commentBusy}
                      className="px-5 py-2 text-xs font-black uppercase tracking-wider transition-all duration-200"
                      style={{
                        background: commentInput.trim() ? accent : "#D8D4CE",
                        color: commentInput.trim() ? "#0D0D0D" : "#999",
                        border: "none",
                        cursor: commentInput.trim() && !commentBusy ? "pointer" : "not-allowed",
                        clipPath: "polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px))",
                      }}
                    >
                      {commentBusy ? "Posting..." : "Post Comment"}
                    </button>
                  </div>
                </div>
              </div>
            </form>

            {/* Comment list */}
            <div className="flex flex-col gap-0">
              {comments.length === 0 && (
                <p className="text-sm font-light py-6 text-center" style={{ color: "#999" }}>
                  Be the first to comment on this act.
                </p>
              )}
              {comments.map((c, idx) => (
                <div
                  key={c.id}
                  className="flex gap-3 py-5"
                  style={{ borderTop: idx === 0 ? "none" : "1px solid #E0DBD3" }}
                >
                  {/* Avatar */}
                  <div
                    className="flex-shrink-0 rounded-full overflow-hidden"
                    style={{ width: 36, height: 36, border: "1px solid #D0CCC4" }}
                  >
                    <img src={c.userAvatar} alt={c.userName} className="w-full h-full object-cover" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                      <span className="text-xs font-black uppercase tracking-wide" style={{ color: "#0D0D0D" }}>
                        {c.userName}
                      </span>
                      <span style={{ fontFamily: "monospace", fontSize: 10, color: "#AAA" }}>
                        {timeAgo(c.postedAt)}
                      </span>
                    </div>
                    <p className="text-sm font-light leading-relaxed mb-3" style={{ color: "#3A3A3A" }}>
                      {c.text}
                    </p>

                    {/* Comment like */}
                    <button
                      onClick={() => handleCommentLike(c.id)}
                      disabled={commentLikeBusy[c.id]}
                      className="flex items-center gap-1.5 transition-all"
                      style={{
                        background: "none", border: "none",
                        cursor: commentLikeBusy[c.id] ? "wait" : "pointer", padding: 0,
                      }}
                    >
                      <svg
                        width="13" height="13" viewBox="0 0 24 24"
                        fill={c.liked ? accent : "none"}
                        stroke={c.liked ? accent : "#AAA"}
                        strokeWidth="2"
                      >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                      <span style={{ fontFamily: "monospace", fontSize: 11, color: c.liked ? accent : "#AAA" }}>
                        {c.likes}
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* END WHITE COMMENT PANEL */}

        </div>
        {/* END LEFT COLUMN */}

        {/* ── RIGHT: Sidebar ── */}
        <div
          className="w-full lg:w-80 flex-shrink-0 mt-10 lg:mt-0"
          style={{ borderLeft: "1px solid #1A1A1A", paddingLeft: 32 }}
        >

          {/* Stats block */}
          <div
            className="p-6 mb-6"
            style={{ background: "#111111", border: "1px solid #1E1E1E" }}
          >
            <div style={{ fontFamily: "monospace", fontSize: 10, color: "#555", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 16 }}>
              Performance Stats
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: fmtNum(likeCount), l: "Likes" },
                { v: fmtNum(talent.views), l: "Views" },
              ].map(({ v, l }) => (
                <div key={l} className="text-center">
                  <div className="text-xl font-black" style={{ color: "#F5F0E8" }}>{v}</div>
                  <div style={{ fontFamily: "monospace", fontSize: 9, color: "#555", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
            {/* Progress bar */}
            <div className="mt-5">
              <div className="flex justify-between mb-1">
                <span style={{ fontFamily: "monospace", fontSize: 9, color: "#555", textTransform: "uppercase", letterSpacing: "0.2em" }}>Engagement</span>
                <span style={{ fontFamily: "monospace", fontSize: 9, color: accent }}>
                  {talent.views > 0 ? ((likeCount / talent.views) * 100).toFixed(1) : "0.0"}%
                </span>
              </div>
              <div style={{ height: 2, background: "#1E1E1E", width: "100%" }}>
                <div
                  style={{
                    height: "100%",
                    background: accent,
                    width: `${talent.views > 0 ? Math.min((likeCount / talent.views) * 100 * 10, 100) : 0}%`,
                    transition: "width 0.5s ease",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Upload CTA */}
          <div
            className="p-6"
            style={{ background: accent }}
          >
            <div className="text-xs font-black uppercase tracking-wider mb-1" style={{ color: "#0D0D0D", opacity: 0.6 }}>
              Got Talent?
            </div>
            <div
              className="text-xl font-black uppercase leading-tight mb-4"
              style={{ color: "#0D0D0D", letterSpacing: "-0.02em" }}
            >
              Claim Your Stage.
            </div>
            <Link
              href="/upload"
              className="inline-block px-4 py-2.5 text-xs font-black uppercase tracking-wider no-underline transition-colors"
              style={{
                background: "#0D0D0D", color: accent,
                clipPath: "polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px))",
              }}
            >
              Upload Now →
            </Link>
          </div>

        </div>
        {/* END RIGHT SIDEBAR */}

      </div>
      {/* END MAIN LAYOUT */}

      <Footer />
    </div>
  );
}