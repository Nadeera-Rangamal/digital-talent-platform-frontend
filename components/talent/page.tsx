"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import HeaderNavigation from "../layout/Navbar";
import Footer from "../layout/Footer";
import TalentChatbot from "../chatbot/TalentChatbot";

type TalentCategory = "All" | "Music" | "Dance" | "Acting" | "Visual Arts" | "Comedy" | "Sports";

type Talent = {
  id: string;
  userName: string;
  userAvatar: string | null;
  category: Exclude<TalentCategory, "All">;
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  likes: number;
  views: number;
  location: string;
  uploadedAt: string;
};

const CATEGORIES: TalentCategory[] = ["All", "Music", "Dance", "Acting", "Visual Arts", "Comedy", "Sports"];

const CAT_COLOR: Record<string, string> = {
  Music: "#F0A500",
  Dance: "#FF3D68",
  Acting: "#7DD3FC",
  "Visual Arts": "#4ADE80",
  Comedy: "#FACC15",
  Sports: "#FB7185",
};

const INK = "#0B0B0D";
const CRIMSON = "#C7361B";

const API_BASE = "http://localhost:8000/api";
const STORAGE_BASE = "http://localhost:8000/storage";

function fmtNum(n: number) { return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n); }
function timeAgo(iso: string) {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (d <= 0) return "Today"; if (d === 1) return "Yesterday";
  if (d < 7) return `${d}d ago`; if (d < 30) return `${Math.floor(d / 7)}w ago`;
  return `${Math.floor(d / 30)}mo ago`;
}

function getProfilePhotoUrl(photo?: string | null) {
  if (!photo) return null;
  if (photo.startsWith("http://") || photo.startsWith("https://")) return photo;
  const cleanPath = photo.replace(/^\/?storage\//, "").replace(/^\//, "");
  return `${STORAGE_BASE}/${cleanPath}`;
}

function getProfilePhoto(record: any) {
  const user = record?.user ?? record?.creator ?? {};
  return record?.profile_photo
    ?? record?.profile_photo_path
    ?? record?.profile_photo_url
    ?? record?.userAvatar
    ?? record?.user_avatar
    ?? user.profile_photo
    ?? user.profile_photo_path
    ?? user.profile_photo_url
    ?? user.avatar
    ?? null;
}

/** Backstage Pass card — the page's signature element.
 *  Each act is a torn festival wristband: photo + perforated seam + a stub
 *  carrying the pass number and category, tilted like it's pinned to a wall. */
function TalentCard({ talent, index }: { talent: Talent; index: number }) {
  const accent = CAT_COLOR[talent.category] ?? "#F0A500";
  const tilt = [-1.1, 0.8, -0.6, 1.2, -0.9][index % 5];
  const passNo = String(index + 1).padStart(3, "0");
  const [avatarError, setAvatarError] = useState(false);
  const [mediaError, setMediaError] = useState(false);

  return (
    <Link
      href={`/talent/${talent.id}`}
      style={{ ["--tilt" as any]: `${tilt}deg`, ["--accent" as any]: accent }}
      className="pass-card group relative block no-underline outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D]"
    >
      <div className="relative bg-[#111214] border border-zinc-800/80 transition-all duration-300 group-hover:border-zinc-600 group-hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)]">
        {/* stub ribbon */}
        <div
          className="absolute top-0 left-4 z-10 px-2.5 py-1 text-[9px] font-black tracking-[0.15em] uppercase text-[#0B0B0D]"
          style={{ backgroundColor: accent, clipPath: "polygon(0 0,100% 0,100% 78%,50% 100%,0 78%)" }}
        >
          {talent.category}
        </div>

        {/* pass number, top right */}
        <div className="absolute top-2 right-2 z-10 font-mono text-[9px] tracking-widest text-zinc-500 bg-[#0B0B0D]/70 px-1.5 py-0.5">
          №{passNo}
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
          {!mediaError ? (
            talent.mediaType === "video" ? (
              <video
                src={talent.mediaUrl}
                muted
                loop
                playsInline
                preload="metadata"
                onError={() => setMediaError(true)}
                onMouseEnter={e => e.currentTarget.play().catch(() => {})}
                onMouseLeave={e => { e.currentTarget.pause(); e.currentTarget.currentTime = 0; }}
                className="w-full h-full object-cover grayscale-[15%] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
              />
            ) : (
              <img
                src={talent.mediaUrl}
                alt={talent.title}
                onError={() => setMediaError(true)}
                className="w-full h-full object-cover grayscale-[15%] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
              />
            )
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-700 text-3xl">🎬</div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/85 via-transparent to-transparent" />
          {talent.mediaType === "video" && (
            <span className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-[#0B0B0D]/85 px-2 py-1 text-[9px] font-mono uppercase tracking-widest text-[#F5F0E8]">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: CRIMSON }} />
              Rec
            </span>
          )}
          <div className="absolute bottom-3 right-3 font-mono text-[10px] text-zinc-300 bg-[#0B0B0D]/70 px-1.5 py-0.5">
            {fmtNum(talent.views)} watching
          </div>
        </div>

        {/* perforated seam */}
        <div className="relative h-0 border-t-2 border-dashed border-zinc-700/70">
          <span className="absolute -left-[1px] -top-[7px] w-3.5 h-3.5 rounded-full bg-[#0B0B0D] border border-zinc-700/70" />
          <span className="absolute -right-[1px] -top-[7px] w-3.5 h-3.5 rounded-full bg-[#0B0B0D] border border-zinc-700/70" />
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 min-w-0">
              {!avatarError && getProfilePhotoUrl(talent.userAvatar) ? (
                <img
                  src={getProfilePhotoUrl(talent.userAvatar) ?? undefined}
                  alt={talent.userName}
                  onError={() => setAvatarError(true)}
                  className="w-7 h-7 rounded-full object-cover border border-zinc-700"
                />
              ) : (
                <span className="w-7 h-7 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[10px] font-bold text-zinc-400">
                  {talent.userName?.charAt(0)?.toUpperCase() || "U"}
                </span>
              )}
              <span className="text-xs text-zinc-400 font-medium truncate">{talent.userName}</span>
            </div>
            <span className="font-mono text-[10px] text-zinc-600 flex-shrink-0">{timeAgo(talent.uploadedAt)}</span>
          </div>

          <h3 className="text-sm font-black text-[#F5F0E8] uppercase tracking-wide truncate mb-1 transition-colors duration-200">
            <span className="group-hover:text-[var(--accent)] transition-colors duration-200">{talent.title}</span>
          </h3>
          <p className="text-xs text-zinc-500 font-light leading-relaxed mb-4 line-clamp-2 h-8">{talent.description}</p>

          <div className="flex items-center justify-between pt-3 border-t border-zinc-900">
            <span className="font-mono text-[11px] text-zinc-500 tracking-tight truncate">📍 {talent.location}</span>
            <div className="flex items-center gap-1 text-zinc-400 flex-shrink-0">
              <svg width="12" height="12" viewBox="0 0 24 24" fill={accent} className="transition-transform duration-300 group-hover:scale-110">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              <span className="font-mono text-xs text-zinc-400">{fmtNum(talent.likes)}</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .pass-card { transform: rotate(var(--tilt)); transition: transform .35s ease; }
        .pass-card:hover, .pass-card:focus-visible { transform: rotate(0deg) translateY(-4px); }
        @media (prefers-reduced-motion: reduce) {
          .pass-card { transform: none !important; }
        }
      `}</style>
    </Link>
  );
}

/** Skeleton card shown while talents load from the database */
function SkeletonCard({ index }: { index: number }) {
  const tilt = [-1.1, 0.8, -0.6, 1.2, -0.9][index % 5];
  return (
    <div style={{ transform: `rotate(${tilt}deg)` }} className="bg-[#111214] border border-zinc-800/80 animate-pulse">
      <div className="aspect-[4/3] w-full bg-zinc-900" />
      <div className="h-0 border-t-2 border-dashed border-zinc-800" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-24 bg-zinc-800 rounded" />
        <div className="h-4 w-40 bg-zinc-800 rounded" />
        <div className="h-3 w-full bg-zinc-900 rounded" />
        <div className="h-3 w-3/4 bg-zinc-900 rounded" />
      </div>
    </div>
  );
}

export default function TalentsPage() {
  const [activeCategory, setActiveCategory] = useState<TalentCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [talents, setTalents] = useState<Talent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 🆕 Database eken "Published" status thiyena talents witharak fetch karanawa
  useEffect(() => {
    const fetchPublishedTalents = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_BASE}/talents/published`, {
          headers: { Accept: "application/json" },
        });

        if (!res.ok) throw new Error("Failed to load talents.");

        const data = await res.json();
        const rawList: any[] = Array.isArray(data) ? data : data.talents || [];
        const list: Talent[] = rawList.map(talent => ({
          ...talent,
          userName: talent.userName ?? talent.user_name ?? talent.user?.name ?? "Unknown talent",
          userAvatar: getProfilePhoto(talent),
        }));
        setTalents(list);
      } catch (err) {
        console.error("Failed to fetch published talents:", err);
        setError("Couldn't reach the server. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPublishedTalents();
  }, []);

  const filtered = talents.filter(t => {
    const matchCat = activeCategory === "All" || t.category === activeCategory;
    const q = searchQuery.toLowerCase();
    return matchCat && (!q || t.title.toLowerCase().includes(q) || t.userName.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
  });

  const marqueeItems = [...CATEGORIES.filter(c => c !== "All"), ...CATEGORIES.filter(c => c !== "All")];

  return (
    <div className="bg-[#0B0B0D] text-[#F5F0E8] min-h-screen antialiased selection:bg-[#F0A500] selection:text-black">
      <HeaderNavigation />

      {/* HERO — cinema marquee */}
      <section className="relative overflow-hidden border-b border-zinc-900 bg-gradient-to-b from-zinc-950 to-[#0B0B0D]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:3rem_3rem] sm:bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        {/* marquee ticker */}
        <div className="relative border-b border-zinc-900 bg-[#0B0B0D] overflow-hidden">
          <div className="marquee-track flex whitespace-nowrap py-2 font-mono text-[10px] sm:text-xs tracking-[0.3em] uppercase text-zinc-500">
            {marqueeItems.map((c, i) => (
              <span key={i} className="flex items-center gap-3 px-4">
                <span className="w-1 h-1 rounded-full" style={{ backgroundColor: CAT_COLOR[c] ?? "#F0A500" }} />
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-12">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.3em] uppercase px-3 py-1 border" style={{ color: CRIMSON, borderColor: `${CRIMSON}40`, backgroundColor: `${CRIMSON}0D` }}>
                <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: CRIMSON }} />
                Live Talent Ecosystem
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight uppercase leading-[0.9] text-white">
                Raw Energy.<br />
                <span className="text-[#F0A500] italic font-light font-serif lowercase">no filters attached.</span>
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 font-light max-w-xl leading-relaxed">
                Welcome to the proving grounds. A raw spotlight for creators across Sri Lanka to showcase authentic, unedited performances.
              </p>
            </div>

            {/* set-list stats, not stat boxes */}
            <div className="flex sm:border-l border-zinc-800 sm:pl-8 font-mono gap-8">
              <div>
                <div className="text-3xl font-black text-white">{loading ? "—" : talents.length}</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1">On the bill</div>
              </div>
              <div>
                <div className="text-3xl font-black text-[#F0A500]">{CATEGORIES.length - 1}</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1">Arenas open</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER BAR — cassette-tab selector */}
      <div className="sticky top-0 z-40 bg-[#0B0B0D]/90 backdrop-blur-md border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 md:gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0">
            {CATEGORIES.map(cat => {
              const isActive = cat === activeCategory;
              const accent = cat === "All" ? "#F5F0E8" : (CAT_COLOR[cat] ?? "#F5F0E8");
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="whitespace-nowrap px-4 py-2 text-[11px] font-black tracking-widest uppercase transition-all border duration-200 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D]"
                  style={{
                    backgroundColor: isActive ? accent : "transparent",
                    color: isActive ? "#0B0B0D" : "#666",
                    borderColor: isActive ? accent : "#1f1f1f",
                    // @ts-ignore — CSS var for focus ring color
                    "--tw-ring-color": accent,
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="SEARCH THE LINE-UP..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-[#111] border border-zinc-800 text-[#F5F0E8] text-xs font-mono tracking-wider p-3 pr-10 outline-none transition-colors focus:border-[#F0A500]"
            />
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 pointer-events-none" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-4">
        <div className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase flex items-center gap-2 flex-wrap">
          <span className="w-1.5 h-1.5 bg-zinc-700 rounded-full" />
          {loading ? "Loading the bill…" : `${filtered.length} ${filtered.length === 1 ? "Pass Issued" : "Passes Issued"}`}
          {!loading && activeCategory !== "All" && ` // ARENA: ${activeCategory}`}
          {!loading && searchQuery && ` // QUERY: "${searchQuery}"`}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 sm:pb-24">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7 pt-2">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} index={i} />)}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center text-center py-20 sm:py-24 px-4 border border-dashed border-zinc-900 bg-[#0f0f0f]/50">
            <span className="text-4xl mb-4 opacity-40">⚠️</span>
            <h3 className="text-sm font-black text-white uppercase tracking-wider mb-1">Signal Lost</h3>
            <p className="text-xs text-zinc-500 font-light max-w-xs leading-relaxed mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-[#F0A500] text-black px-4 py-2 text-xs font-black uppercase tracking-wider"
            >
              Retry
            </button>
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7 pt-2">
            {filtered.map((talent, i) => <TalentCard key={talent.id} talent={talent} index={i} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-20 sm:py-24 px-4 border border-dashed border-zinc-900 bg-[#0f0f0f]/50">
            <span className="text-4xl mb-4 opacity-40">🎟️</span>
            <h3 className="text-sm font-black text-white uppercase tracking-wider mb-1">No Passes Match This Search</h3>
            <p className="text-xs text-zinc-500 font-light max-w-xs leading-relaxed mb-6">
              {searchQuery ? `Nothing under "${searchQuery}".` : talents.length === 0 ? "No acts have been published yet." : `No acts booked under ${activeCategory} yet.`}
            </p>
            <div className="flex items-center gap-3 flex-wrap justify-center">
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="px-4 py-2 border border-zinc-800 text-xs text-zinc-400 font-mono uppercase hover:text-white hover:border-zinc-700 transition-colors">
                  Reset Filter
                </button>
              )}
              <Link href="/upload" className="bg-[#F0A500] text-black px-4 py-2 text-xs font-black uppercase tracking-wider">
                Drop Your Deck
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <TalentChatbot />

      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .marquee-track {
          width: max-content;
          animation: marquee-scroll 28s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>
    </div>
  );
}