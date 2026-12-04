"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import HeaderNavigation from "../layout/Navbar";
import Footer from "../layout/Footer";

interface UserProfile {
  id?: number;
  name: string;
  email: string;
  street_address?: string;
  city?: string;
  state?: string;
  country?: string;
  postal_code?: string;
  profile_photo_url?: string;
  profile_photo_path?: string;
}

type TalentStatus = "Published" | "Pending" | "Rejected";
type MediaType = "image" | "video";

interface Talent {
  id: number | string;
  title: string;
  category: string;
  views?: number;
  likes?: number;
  status?: TalentStatus;
  media_type?: MediaType;
  created_at?: string;
  media_url?: string;
  media_path?: string;
}

// 🆕 Competition entry (application) type
interface CompetitionEntry {
  id: number | string;
  name: string;
  address: string;
  phone?: string;
  message?: string;
  status: "Pending" | "Approved" | "Rejected";
  marks?: number | null;
  video_url?: string | null;
  created_at?: string;
  competition_id: number | string;
  competition_title: string;
  competition_category?: string;
  competition_status?: string;
  prize_pool?: string;
}

const ENTRY_STATUS_STYLE: Record<
  "Pending" | "Approved" | "Rejected",
  { dot: string; badgeBg: string; badgeText: string }
> = {
  Approved: { dot: "bg-emerald-400", badgeBg: "bg-emerald-500/15 border-emerald-500/40", badgeText: "text-emerald-300" },
  Pending: { dot: "bg-amber-400", badgeBg: "bg-amber-500/15 border-amber-500/40", badgeText: "text-amber-300" },
  Rejected: { dot: "bg-red-400", badgeBg: "bg-red-500/15 border-red-500/40", badgeText: "text-red-300" },
};

const RECENT_ACTIVITIES = [
  { id: 1, type: "like", text: "Nimasha Silva liked your submission 'Midnight Raaga'", time: "2 hours ago" },
  { id: 2, type: "system", text: "Your submission 'Acoustic Fusion Cover' was sent for moderation.", time: "1 day ago" },
  { id: 3, type: "feature", text: "You were featured in the 'Top Music Acts of Colombo' list!", time: "3 days ago" },
];

const STATUS_FILTERS: Array<"All" | TalentStatus> = ["All", "Published", "Pending", "Rejected"];

const STATUS_STYLE: Record<TalentStatus, { dot: string; ring: string; badgeBg: string; badgeText: string; glow: string }> = {
  Published: { dot: "bg-emerald-400", ring: "ring-emerald-500/40", badgeBg: "bg-emerald-500/15 border-emerald-500/40", badgeText: "text-emerald-300", glow: "shadow-emerald-500/10" },
  Pending:   { dot: "bg-amber-400",   ring: "ring-amber-500/40",   badgeBg: "bg-amber-500/15 border-amber-500/40",     badgeText: "text-amber-300",   glow: "shadow-amber-500/10" },
  Rejected:  { dot: "bg-red-400",     ring: "ring-red-500/40",     badgeBg: "bg-red-500/15 border-red-500/40",         badgeText: "text-red-300",     glow: "shadow-red-500/10" },
};

const CAT_ACCENT: Record<string, string> = {
  Music: "#F0A500",
  Dance: "#FF3D68",
  Acting: "#7DD3FC",
  "Visual Arts": "#4ADE80",
  Comedy: "#FACC15",
  Sports: "#FB7185",
};

/* ─── Single Talent Card ─── */
function TalentCard({ item, getTalentMediaUrl }: { item: Talent; getTalentMediaUrl: (t: Talent) => string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mediaError, setMediaError] = useState(false);
  const status: TalentStatus = item.status || "Pending";
  const style = STATUS_STYLE[status];
  const isLive = status === "Published";
  const isVideo = item.media_type === "video";
  const accent = CAT_ACCENT[item.category] || "#F0A500";
  const mediaUrl = getTalentMediaUrl(item);

  return (
    <div
      className={`group relative bg-[#111214] border rounded-xl overflow-hidden transition-all duration-300 flex flex-col ${
        isLive
          ? `border-zinc-800 hover:border-zinc-600 hover:shadow-xl ${style.glow}`
          : "border-zinc-900"
      } ${!isLive ? "opacity-90" : ""}`}
    >
      {/* MEDIA */}
      <div
        className="relative w-full aspect-video bg-zinc-900 overflow-hidden"
        onMouseEnter={() => isVideo && videoRef.current?.play().catch(() => {})}
        onMouseLeave={() => {
          if (isVideo && videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
          }
        }}
      >
        {!mediaError ? (
          isVideo ? (
            <video
              ref={videoRef}
              src={mediaUrl}
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setMediaError(true)}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                isLive ? "group-hover:scale-105" : "grayscale-[35%]"
              }`}
            />
          ) : (
            <img
              src={mediaUrl}
              alt={item.title}
              onError={() => setMediaError(true)}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                isLive ? "group-hover:scale-105" : "grayscale-[35%]"
              }`}
            />
          )
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-700 text-3xl">
            🎬
          </div>
        )}

        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent pointer-events-none" />

        {/* play icon hint for video */}
        {isVideo && !mediaError && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-0 transition-opacity">
            <span className="w-10 h-10 rounded-full bg-black/50 border border-white/30 flex items-center justify-center text-white text-xs">
              ▶
            </span>
          </div>
        )}

        {/* status pill - top left */}
        <span
          className={`absolute top-2.5 left-2.5 flex items-center gap-1.5 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded-full border backdrop-blur-sm ${style.badgeBg} ${style.badgeText}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${style.dot} ${isLive ? "animate-pulse" : ""}`} />
          {status}
        </span>

        {/* media type icon - top right */}
        <span className="absolute top-2.5 right-2.5 text-[10px] font-mono px-1.5 py-1 rounded-md bg-black/50 border border-white/10 text-zinc-300 backdrop-blur-sm">
          {isVideo ? "🎬" : "🖼️"}
        </span>
        

        {/* title over media */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <span
            className="text-[9px] font-mono font-black uppercase tracking-widest px-2 py-0.5 rounded-full mb-1.5 inline-block"
            style={{ backgroundColor: `${accent}25`, color: accent, border: `1px solid ${accent}55` }}
          >
            {item.category || "General"}
          </span>
          <h3 className="text-sm font-bold text-white uppercase tracking-wide leading-tight truncate drop-shadow-lg">
            {item.title}
          </h3>
        </div>
      </div>

      {/* FOOTER */}
      <div className="p-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-4 font-mono text-[11px] text-zinc-400">
          <span className="flex items-center gap-1">
            👁 <span className="text-zinc-200 font-semibold">{(item.views || 0).toLocaleString()}</span>
          </span>
          <span className="flex items-center gap-1">
            ❤ <span className="text-zinc-200 font-semibold">{item.likes || 0}</span>
          </span>
        </div>

        {isLive ? (
          <Link
            href={`/talent/${item.id}`}
            className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-md text-black transition-transform active:scale-95"
            style={{ backgroundColor: accent }}
          >
            View ➔
          </Link>
        ) : (
          <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1.5 rounded-md border border-zinc-800 text-zinc-600">
            Locked
          </span>
        )}
      </div>

      {!isLive && (
        <p className="px-3 pb-3 -mt-1 text-[10px] font-mono text-zinc-600 leading-relaxed">
          {status === "Pending"
            ? "⏳ Waiting for admin review — not visible to the public yet."
            : "✕ Not approved by admin."}
        </p>
      )}
    </div>
  );
}

export default function UserDashboard() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [userTalents, setUserTalents] = useState<Talent[]>([]);
  const [imageError, setImageError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [talentsLoading, setTalentsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "submissions" | "competitions">("overview");
  const [statusFilter, setStatusFilter] = useState<"All" | TalentStatus>("All");
  const router = useRouter();

  // 🆕 Competition entries state
  const [competitionEntries, setCompetitionEntries] = useState<CompetitionEntry[]>([]);
  const [entriesLoading, setEntriesLoading] = useState(true);

  const getProfileImageUrl = (userData: UserProfile | null) => {
    if (!userData) return null;
    const photoPath = userData.profile_photo_url || userData.profile_photo_path;
    if (!photoPath) return null;

    if (photoPath.startsWith("http://") || photoPath.startsWith("https://")) {
      return photoPath;
    }
    const cleanPath = photoPath.replace(/^\/?storage\//, "").replace(/^\//, "");
    return `http://localhost:8000/storage/${cleanPath}`;
  };

  // 🆕 media_type eka balala, real video/image url eka හදනවා (broken <img> icon eka fix කරන්නේ මෙතනින්)
  const getTalentMediaUrl = (talent: Talent) => {
    const path = talent.media_url || talent.media_path;
    if (!path) return "";
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const cleanPath = path.replace(/^\/?storage\//, "").replace(/^\//, "");
    return `http://localhost:8000/storage/${cleanPath}`;
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const fetchDashboardData = async () => {
      try {
        const userRes = await fetch("http://localhost:8000/api/user", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        if (userRes.ok) {
          const userData = await userRes.json();
          setUser(userData);
          localStorage.setItem("user", JSON.stringify(userData));
        } else {
          const storedUserData = localStorage.getItem("user");
          if (storedUserData) setUser(JSON.parse(storedUserData));
        }

        const talentsRes = await fetch("http://localhost:8000/api/user/talents", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        if (talentsRes.ok) {
          const talentsData = await talentsRes.json();
          setUserTalents(Array.isArray(talentsData) ? talentsData : talentsData.talents || []);
        }

        // 🆕 Logged-in user ge own competition entries fetch karanawa
        const entriesRes = await fetch("http://localhost:8000/api/user/competition-entries", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        if (entriesRes.ok) {
          const entriesData = await entriesRes.json();
          setCompetitionEntries(Array.isArray(entriesData) ? entriesData : []);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
        const storedUserData = localStorage.getItem("user");
        if (storedUserData) setUser(JSON.parse(storedUserData));
      } finally {
        setLoading(false);
        setTalentsLoading(false);
        setEntriesLoading(false); // 🆕
      }
    };

    fetchDashboardData();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="bg-[#0D0D0D] text-[#F0A500] min-h-screen flex items-center justify-center font-mono text-xs tracking-widest uppercase">
        STABILIZING NODE CONNECTION...
      </div>
    );
  }

  const profileImageUrl = getProfileImageUrl(user);

  const publishedCount = userTalents.filter(t => t.status === "Published").length;
  const pendingCount = userTalents.filter(t => t.status === "Pending").length;
  const rejectedCount = userTalents.filter(t => t.status === "Rejected").length;
  const totalViews = userTalents.reduce((sum, t) => sum + (t.views || 0), 0);
  const totalLikes = userTalents.reduce((sum, t) => sum + (t.likes || 0), 0);

  const USER_STATS = [
    { label: "Total Views", value: totalViews.toLocaleString(), icon: "👁", isPositive: true },
    { label: "Total Likes", value: totalLikes.toLocaleString(), icon: "❤", isPositive: true },
    { label: "Published", value: String(publishedCount).padStart(2, "0"), icon: "✔", subtitle: "Live on site", isPositive: true },
    { label: "Submissions", value: String(userTalents.length).padStart(2, "0"), icon: "📁", subtitle: `${pendingCount} Under Review`, isPositive: pendingCount === 0 },
  ];

  const filteredTalents = statusFilter === "All"
    ? userTalents
    : userTalents.filter(t => t.status === statusFilter);

  return (
    <div className="bg-[#0D0D0D] text-[#F5F0E8] min-h-screen antialiased selection:bg-[#F0A500] selection:text-black">
      <HeaderNavigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-20 space-y-8">

        {/* 1. TOP BANNER / PROFILE HEADER */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#161616] to-[#0d0d0d] border border-zinc-800 rounded-2xl p-4 sm:p-6 md:p-8">
          <div className="absolute top-0 right-0 w-48 sm:w-72 h-48 sm:h-72 bg-[#F0A500]/8 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#F0A500]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 w-full lg:w-auto">
              <div className="relative flex-shrink-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-zinc-900 border-2 border-[#F0A500] flex items-center justify-center font-black text-xl sm:text-2xl text-[#F0A500] overflow-hidden shadow-lg shadow-[#F0A500]/20">
                  {profileImageUrl && !imageError ? (
                    <img
                      src={profileImageUrl}
                      alt={user?.name || "User Avatar"}
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-center select-none"
                    />
                  ) : (
                    <span>{user?.name?.charAt(0)?.toUpperCase() || "U"}</span>
                  )}
                </div>
                <span className="absolute bottom-0 right-0 sm:bottom-1 sm:right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-emerald-500 border-2 border-[#0D0D0D] rounded-full" title="Online" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <h1 className="text-lg sm:text-2xl font-black uppercase text-white tracking-wide truncate">
                    {user?.name || "Anonymous Creator"}
                  </h1>
                  <span className="text-[9px] sm:text-[10px] font-mono font-black uppercase px-2 py-0.5 bg-[#F0A500] text-black rounded-full shrink-0">
                    SECURE NODE ACTIVE
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs font-mono text-zinc-400 mb-2 leading-tight">
                  <span className="text-[#F0A500]">{user?.email}</span> <span className="hidden sm:inline">•</span> <br className="sm:hidden" />📍 {user?.city || "Colombo"}, {user?.country || "LK"}
                </p>
                <p className="text-xs text-zinc-400 font-light max-w-xl line-clamp-2 leading-relaxed">
                  Welcome to your creator ecosystem. Authenticated via local session cache.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full lg:w-auto pt-2 lg:pt-0 border-t border-zinc-800/80 lg:border-none">
              <Link
                href="/profile"
                className="flex-1 sm:flex-none text-center bg-[#F0A500] hover:bg-[#d49100] text-black font-mono text-xs font-black uppercase px-4 py-2.5 rounded-lg tracking-wider transition-all duration-200 shadow-lg shadow-[#F0A500]/10"
              >
                Profile Details
              </Link>
              <Link
                href="/updatetalent"
                className="flex-1 sm:flex-none text-center border border-zinc-800 hover:border-zinc-600 text-zinc-300 font-mono text-xs uppercase px-4 py-2.5 rounded-lg transition-colors bg-zinc-950/50 hover:bg-zinc-900"
              >
                Talents
              </Link>
              <Link
                href="/competitions"
                className="flex-1 sm:flex-none text-center border border-zinc-800 hover:border-zinc-600 text-zinc-300 font-mono text-xs uppercase px-4 py-2.5 rounded-lg transition-colors bg-zinc-950/50 hover:bg-zinc-900"
              >
                Competitions
              </Link>

              <button
                onClick={handleLogout}
                className="flex-1 sm:flex-none text-center border border-red-900/50 hover:border-red-500 text-red-400 font-mono text-xs uppercase px-4 py-2.5 rounded-lg transition-all bg-red-950/20 hover:bg-red-900/40 font-bold"
              >
                Logout ➔
              </button>
            </div>

          </div>
        </section>

        {/* 2. USER SYSTEM PROFILE & PHYSICAL COORDINATES CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-[#111] border border-zinc-800 rounded-xl p-5 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400 border-b border-zinc-800 pb-2">
              System Profile
            </h3>
            <div className="space-y-3 font-mono text-xs">
              <div>
                <span className="text-zinc-600 block uppercase text-[10px] tracking-wider">Assigned Identity</span>
                <span className="text-white text-sm font-semibold">{user?.name}</span>
              </div>
              <div>
                <span className="text-zinc-600 block uppercase text-[10px] tracking-wider">Network Mailbox</span>
                <span className="text-[#F0A500]">{user?.email}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#111] border border-zinc-800 rounded-xl p-5 space-y-4 lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400 border-b border-zinc-800 pb-2">
              Registered Physical Coordinates
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
              <div>
                <span className="text-zinc-600 block uppercase text-[10px] tracking-wider">Street Interface</span>
                <span className="text-zinc-300">{user?.street_address || "N/A"}</span>
              </div>
              <div>
                <span className="text-zinc-600 block uppercase text-[10px] tracking-wider">City Node</span>
                <span className="text-zinc-300">{user?.city || "N/A"}</span>
              </div>
              <div>
                <span className="text-zinc-600 block uppercase text-[10px] tracking-wider">State / Protocol Zone</span>
                <span className="text-zinc-300">{user?.state || "N/A"}</span>
              </div>
              <div>
                <span className="text-zinc-600 block uppercase text-[10px] tracking-wider">Global Registry (Country)</span>
                <span className="text-[#F0A500] font-bold">{user?.country || "N/A"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. STATS CARDS GRID */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {USER_STATS.map((stat, i) => (
            <div key={i} className="bg-[#111] border border-zinc-800 rounded-xl p-4 sm:p-5 relative overflow-hidden hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between mb-1 sm:mb-2">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                  {stat.label}
                </span>
                <span className="text-sm opacity-60">{stat.icon}</span>
              </div>
              <span className="text-2xl sm:text-3xl font-black text-white font-mono block">
                {stat.value}
              </span>
              {stat.subtitle && (
                <span className={`text-[10px] font-mono mt-1 block truncate ${stat.isPositive ? "text-zinc-600" : "text-amber-400"}`}>
                  {stat.subtitle}
                </span>
              )}
            </div>
          ))}
        </section>

        {/* 4. NAVIGATION TABS */}
        <div className="border-b border-zinc-800 flex gap-6 font-mono text-xs overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab("overview")}
            className={`pb-3 uppercase tracking-wider font-bold whitespace-nowrap transition-all relative ${
              activeTab === "overview" ? "text-[#F0A500]" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Overview
            {activeTab === "overview" && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F0A500] rounded-full" />}
          </button>
          <button
            onClick={() => setActiveTab("submissions")}
            className={`pb-3 uppercase tracking-wider font-bold whitespace-nowrap transition-all relative ${
              activeTab === "submissions" ? "text-[#F0A500]" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            My Submissions ({userTalents.length})
            {activeTab === "submissions" && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F0A500] rounded-full" />}
          </button>
          {/* 🆕 My Competitions tab */}
          <button
            onClick={() => setActiveTab("competitions")}
            className={`pb-3 uppercase tracking-wider font-bold whitespace-nowrap transition-all relative ${
              activeTab === "competitions" ? "text-[#F0A500]" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            My Competitions ({competitionEntries.length})
            {activeTab === "competitions" && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F0A500] rounded-full" />}
          </button>
        </div>

        {/* 🆕 5b. MY COMPETITION ENTRIES TAB */}
        {activeTab === "competitions" && (
          <section className="space-y-4 sm:space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="text-xs sm:text-sm font-mono uppercase tracking-widest text-zinc-400">
                Your Competition Applications
              </h2>
              <Link href="/competitions" className="text-xs font-mono text-[#F0A500] hover:underline">
                + Enter a New Competition
              </Link>
            </div>

            {entriesLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2].map((i) => (
                  <div key={i} className="h-64 rounded-xl bg-zinc-900 border border-zinc-800 animate-pulse" />
                ))}
              </div>
            ) : competitionEntries.length === 0 ? (
              <div className="p-10 text-center font-mono text-xs border border-dashed border-zinc-800 rounded-xl bg-[#111] space-y-3">
                <div className="text-3xl mb-2">🏆</div>
                <p className="text-zinc-400">YOU HAVEN'T ENTERED ANY COMPETITIONS YET.</p>
                <Link
                  href="/competitions"
                  className="inline-block bg-[#F0A500] text-black px-4 py-2 rounded-lg font-bold uppercase hover:bg-[#d49100] transition-colors"
                >
                  Browse Competitions
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {competitionEntries.map((entry) => {
                  const style = ENTRY_STATUS_STYLE[entry.status];
                  return (
                    <div
                      key={entry.id}
                      className="bg-[#111] border border-zinc-800 rounded-xl overflow-hidden flex flex-col hover:border-zinc-700 transition-colors"
                    >
                      {/* Video thumbnail */}
                      <div className="relative aspect-video w-full bg-zinc-900 overflow-hidden">
                        {entry.video_url ? (
                          <video
                            src={entry.video_url}
                            muted
                            preload="metadata"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-zinc-700 text-2xl">
                            🎬
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent pointer-events-none" />

                        <span
                          className={`absolute top-2.5 left-2.5 flex items-center gap-1.5 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded-full border backdrop-blur-sm ${style.badgeBg} ${style.badgeText}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${style.dot} ${entry.status === "Pending" ? "animate-pulse" : ""}`} />
                          {entry.status}
                        </span>
                        {/* 🆕 Marks badge */}
                        {entry.marks !== null && entry.marks !== undefined && (
                          <span className="absolute top-2.5 right-2.5 flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded-full border backdrop-blur-sm bg-[#F0A500]/15 border-[#F0A500]/40 text-[#F0A500]">
                            ★ {entry.marks}/100
                          </span>
                        )}

                        <div className="absolute bottom-0 left-0 right-0 p-3">
                          <h3 className="text-sm font-bold text-white uppercase tracking-wide leading-tight truncate drop-shadow-lg">
                            {entry.competition_title}
                          </h3>
                          {entry.competition_category && (
                            <p className="text-[10px] font-mono text-zinc-400 mt-0.5">
                              {entry.competition_category}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Details */}
                      <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                        <div className="space-y-1.5 font-mono text-[10px] text-zinc-500">
                          {entry.prize_pool && (
                            <div className="flex justify-between">
                              <span>Prize Pool</span>
                              <span className="text-[#F0A500] font-bold">{entry.prize_pool}</span>
                            </div>
                          )}
                                                    {/* 🆕 Marks row */}
                          {entry.marks !== null && entry.marks !== undefined && (
                            <div className="flex justify-between">
                              <span>Judge's Mark</span>
                              <span className="text-[#F0A500] font-bold">{entry.marks} / 100</span>
                            </div>
                          )}
                          
                          <div className="flex justify-between">
                            <span>Submitted</span>
                            <span className="text-zinc-300">{entry.created_at}</span>
                          </div>
                        </div>

                        {entry.status === "Approved" && (
                          <p className="text-[10px] font-mono text-emerald-400 leading-relaxed">
                            ✔ Congratulations! Your entry has been approved.
                          </p>
                        )}
                        {entry.status === "Pending" && (
                          <p className="text-[10px] font-mono text-amber-400 leading-relaxed">
                            ⏳ Waiting for admin review.
                          </p>
                        )}
                        {entry.status === "Rejected" && (
                          <p className="text-[10px] font-mono text-red-400 leading-relaxed">
                            ✕ This entry was not approved.
                          </p>
                        )}
                                                
                        <Link
                          href={`/competition/${entry.competition_id}`}
                          className="mt-2 text-center text-[10px] font-mono font-bold uppercase tracking-widest py-2 rounded-lg border border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-white transition-colors"
                        >
                          View Competition
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* 5. MAIN CONTENT AREA (Overview + My Submissions) */}
        {activeTab !== "competitions" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

          {/* Left Column: User's Uploaded Talents */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <div className="flex items-center justify-between mb-2 flex-wrap gap-3">
              <h2 className="text-xs sm:text-sm font-mono uppercase tracking-widest text-zinc-400">
                Your Talent Decks
              </h2>
              <Link href="/updatetalent" className="text-xs font-mono text-[#F0A500] hover:underline">
                + Add / Manage Talent
              </Link>
            </div>

            {/* STATUS FILTER PILLS */}
            <div className="flex flex-wrap gap-2">
              {STATUS_FILTERS.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`text-[10px] font-mono uppercase tracking-widest px-3 py-1.5 rounded-full border transition-colors ${
                    statusFilter === s
                      ? "bg-[#F0A500] text-black border-[#F0A500] font-bold"
                      : "text-zinc-400 border-zinc-800 hover:border-zinc-600"
                  }`}
                >
                  {s}
                  {s !== "All" && (
                    <span className="ml-1 opacity-70">
                      ({s === "Published" ? publishedCount : s === "Pending" ? pendingCount : rejectedCount})
                    </span>
                  )}
                </button>
              ))}
            </div>

            {talentsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2].map(i => (
                  <div key={i} className="aspect-video rounded-xl bg-zinc-900 border border-zinc-800 animate-pulse" />
                ))}
              </div>
            ) : filteredTalents.length === 0 ? (
              <div className="p-10 text-center font-mono text-xs border border-dashed border-zinc-800 rounded-xl bg-[#111] space-y-3">
                <div className="text-3xl mb-2">🎭</div>
                <p className="text-zinc-400">
                  {statusFilter === "All"
                    ? "NO TALENT SUBMISSIONS FOUND IN DATABASE."
                    : `NO "${statusFilter.toUpperCase()}" SUBMISSIONS FOUND.`}
                </p>
                {statusFilter === "All" && (
                  <Link
                    href="/updatetalent"
                    className="inline-block bg-[#F0A500] text-black px-4 py-2 rounded-lg font-bold uppercase hover:bg-[#d49100] transition-colors"
                  >
                    Upload Your First Talent
                  </Link>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredTalents.map((item) => (
                  <TalentCard key={item.id} item={item} getTalentMediaUrl={getTalentMediaUrl} />
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Logs & Activity */}
          <div className="space-y-6">
            <div className="border border-zinc-800 bg-[#111] rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0A500] font-bold">
                  Access & Operations Logs
                </h3>
                <span className="font-mono text-[9px] text-zinc-600">LIVE RELAY SYNC</span>
              </div>

              <div className="space-y-2 font-mono text-xs text-zinc-500">
                <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-zinc-900 transition-colors">
                  <span className="text-emerald-500">[OK]</span>
                  <span className="text-zinc-300 flex-1">Secured encryption handshake established.</span>
                </div>
                <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-zinc-900 transition-colors">
                  <span className="text-emerald-500">[OK]</span>
                  <span className="text-zinc-300 flex-1">
                    {publishedCount} of {userTalents.length} submissions live and synchronized.
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#111] border border-zinc-800 rounded-xl p-4 sm:p-5">
              <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-4 pb-2 border-b border-zinc-800">
                Live Notifications
              </h2>

              <div className="space-y-4">
                {RECENT_ACTIVITIES.map((act) => (
                  <div key={act.id} className="text-xs space-y-1">
                    <p className="text-zinc-300 font-light leading-snug">{act.text}</p>
                    <span className="font-mono text-[10px] text-zinc-600 block">{act.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
        )}
      </main>

      <Footer />
    </div>
  );
}