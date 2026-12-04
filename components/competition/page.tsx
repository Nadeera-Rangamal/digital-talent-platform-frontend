"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import HeaderNavigation from "../layout/Navbar";
import Footer from "../layout/Footer";
import { Competition, CompetitionStatus } from "@/lib/competitions-data";
import TalentChatbot from "../chatbot/TalentChatbot";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

// 🆕 Leaderboard entry type
interface LeaderboardEntry {
  id: number | string;
  name: string;
  video_url: string | null;
  marks: number | null;
  judge_count: number;
}

export default function CompetitionsPage() {
  const [activeFilter, setActiveFilter] = useState<CompetitionStatus>("All");
  const [competitionsData, setCompetitionsData] = useState<Competition[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 🆕 Leaderboard modal state
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [leaderboardCompetition, setLeaderboardCompetition] = useState<Competition | null>(null);
  const [leaderboardEntries, setLeaderboardEntries] = useState<LeaderboardEntry[]>([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const [leaderboardError, setLeaderboardError] = useState<string | null>(null);

  // 🆕 Bigger, easier-to-watch video popup (opened from a leaderboard thumbnail)
  const [playingVideo, setPlayingVideo] = useState<{ url: string; name: string } | null>(null);

  // 🆕 Let people press Escape to close the video popup
  useEffect(() => {
    if (!playingVideo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPlayingVideo(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [playingVideo]);

  useEffect(() => {
    const fetchCompetitions = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`${API_URL}/competitions`);
        if (!res.ok) throw new Error("Failed to load competitions.");
        const data = await res.json();
        setCompetitionsData(data);
        setError(null);
      } catch (err) {
        setError("Unable to load competitions right now. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCompetitions();
  }, []);

  // 🆕 Open leaderboard modal + fetch ranked entries for that competition
  const openLeaderboard = async (comp: Competition) => {
    setLeaderboardCompetition(comp);
    setLeaderboardOpen(true);
    setLeaderboardLoading(true);
    setLeaderboardError(null);
    setLeaderboardEntries([]);

    try {
      const res = await fetch(`${API_URL}/competitions/${comp.id}/leaderboard`);
      if (!res.ok) throw new Error("Failed to load leaderboard.");
      const result = await res.json();
      if (result.success) {
        setLeaderboardEntries(result.entries);
      } else {
        setLeaderboardError("Could not load the leaderboard right now.");
      }
    } catch (err) {
      setLeaderboardError("Could not load the leaderboard right now.");
    } finally {
      setLeaderboardLoading(false);
    }
  };

  const closeLeaderboard = () => {
    setLeaderboardOpen(false);
    setLeaderboardCompetition(null);
    setLeaderboardEntries([]);
    setLeaderboardError(null);
    setPlayingVideo(null); // 🆕 close the video popup too, if open
  };

  const getStatusBadge = (status: Competition["status"]) => {
    switch (status) {
      case "Active":
        return (
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1">
            ● Live & Open
          </span>
        );
      case "Upcoming":
        return (
          <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1">
            ⏳ Upcoming
          </span>
        );
      case "Closed":
        return (
          <span className="bg-zinc-800 text-zinc-500 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1">
            ✕ Concluded
          </span>
        );
    }
  };

  const filteredCompetitions = competitionsData.filter(
    (comp) => activeFilter === "All" || comp.status === activeFilter
  );

  return (
    <div className="bg-[#FAF9F6] text-zinc-900 min-h-screen font-sans selection:bg-emerald-500 selection:text-black antialiased flex flex-col justify-between">
      <HeaderNavigation />

      {/* HERO SECTION - Light clean background */}
      <section className="relative pt-32 pb-16 border-b border-zinc-200 bg-gradient-to-b from-white to-[#FAF9F6]">
        {/* Subtle sharp grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#EAEAEA_1px,transparent_1px),linear-gradient(to_bottom,#EAEAEA_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-4">
          
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-zinc-950 leading-none">
            Prove Your <br />
            <span className="font-serif italic font-light text-emerald-600 lowercase">
              superiority.
            </span>
          </h1>
          <p className="text-sm text-zinc-600 font-light max-w-xl leading-relaxed">
            Admin-curated high-stakes competitions. Submit your best work,
            benchmark against global talent, and claim uncompromised rewards.
          </p>
        </div>
      </section>

      {/* FILTER CONTROL HUB - Dark container inside light background */}
      <div className="sticky top-20 z-30 bg-[#FAF9F6]/80 backdrop-blur-md py-4 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 bg-[#111] p-1.5 border border-zinc-900 shadow-sm">
            {(["All", "Active", "Upcoming", "Closed"] as CompetitionStatus[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-[11px] font-mono uppercase tracking-widest transition-all ${
                  activeFilter === filter
                    ? "bg-[#FAF9F6] text-black font-bold"
                    : "bg-transparent text-zinc-500 hover:text-white"
                }`}
              >
                {filter}{" "}
                {filter === "All"
                  ? ""
                  : `(${competitionsData.filter((c) => c.status === filter).length})`}
              </button>
            ))}
          </div>

          <div className="hidden sm:block text-right font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
            Total Arenas: {competitionsData.length}
          </div>
        </div>
      </div>

      {/* COMPETITIONS LIST GRID */}
      <main className="max-w-7xl mx-auto px-6 py-12 flex-1 w-full">
        {isLoading ? (
          /* Loading State */
          <div className="text-center py-24 border border-dashed border-zinc-300 bg-white/50">
            <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest">
              Loading arenas...
            </p>
          </div>
        ) : error ? (
          /* Error State */
          <div className="text-center py-24 border border-dashed border-red-300 bg-red-50/50">
            <p className="text-red-400 font-mono text-xs uppercase tracking-widest">
              {error}
            </p>
          </div>
        ) : filteredCompetitions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompetitions.map((comp) => (
              /* THE DARK CARD */
              <div
                key={comp.id}
                className="group relative bg-[#111111] border border-zinc-900 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-zinc-700 hover:shadow-xl rounded-xs"
              >
                {/* Visual Cover Header */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-black border-b border-zinc-900">
                  {comp.coverImage ? (
                    <img
                      src={comp.coverImage}
                      alt={comp.title}
                      className="w-full h-full object-cover grayscale opacity-40 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-60"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-zinc-900 to-black" />
                  )}

                  {/* Status Floating Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    {getStatusBadge(comp.status)}
                  </div>

                  {/* Category floating Badge */}
                  <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-2.5 py-0.5 border border-zinc-800 font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                    {comp.category}
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-xl font-black uppercase tracking-wide text-white group-hover:text-emerald-400 transition-colors duration-200">
                      {comp.title}
                    </h2>
                    <p className="text-xs font-mono text-zinc-500 tracking-tight">
                      {comp.subtitle}
                    </p>
                    <p className="text-xs text-zinc-400 font-light line-clamp-3 pt-2 leading-relaxed">
                      {comp.description}
                    </p>
                  </div>

                  {/* Reward & Meta Parameters */}
                  <div className="space-y-3 pt-4 border-t border-zinc-900/60">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[10px] uppercase text-zinc-500 tracking-wider">
                        Price Pool
                      </span>
                      <span className="text-sm font-black text-emerald-400 font-mono tracking-tight">
                        {comp.prizePool}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[11px] font-mono text-zinc-500">
                      <span>Timeline</span>
                      <span className="text-zinc-400">
                        {comp.startDate} — {comp.endDate}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[11px] font-mono text-zinc-500">
                      <span>Active Contenders</span>
                      <span className="text-white font-bold">
                        {comp.participantsCount}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action CTA Button */}
                <div className="p-6 pt-0 space-y-2">
                  <Link
                    href={`/login`}
                    className={`w-full block text-center font-mono text-xs uppercase tracking-widest py-3 font-bold transition-all ${
                      comp.status === "Active"
                        ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                        : comp.status === "Upcoming"
                        ? "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
                        : "bg-zinc-950 text-zinc-600 cursor-not-allowed pointer-events-none"
                    }`}
                  >
                    {comp.status === "Active" && "Enter Arena ↓"}
                    {comp.status === "Upcoming" && "View Prerequisites"}
                    {comp.status === "Closed" && "Arena Closed"}
                  </Link>

                  {/* 🆕 View Leaderboard button */}
                  <button
                    onClick={() => openLeaderboard(comp)}
                    className="w-full text-center font-mono text-xs uppercase tracking-widest py-3 font-bold border border-zinc-800 text-zinc-300 hover:border-emerald-500/50 hover:text-emerald-400 transition-all"
                  >
                    🏆 View Leaderboard
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Fallback Screen - Styled to fit the light background */
          <div className="text-center py-24 border border-dashed border-zinc-300 bg-white/50">
            <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest">
              No battlegrounds found matching this criteria.
            </p>
          </div>
        )}
      </main>

      {/* 🆕 LEADERBOARD MODAL */}
      {leaderboardOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLeaderboard();
          }}
        >
          <div className="w-full max-w-2xl max-h-[85vh] bg-[#111111] border border-zinc-800 rounded-lg overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-zinc-900 bg-[#161616]">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400">
                  🏆 Leaderboard
                </span>
                <h3 className="text-sm sm:text-base font-black uppercase tracking-wide text-white">
                  {leaderboardCompetition?.title}
                </h3>
              </div>
              <button
                onClick={closeLeaderboard}
                className="text-zinc-500 hover:text-white w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors flex-shrink-0"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-5 sm:p-6 space-y-3">
              {leaderboardLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 rounded-lg bg-zinc-900 border border-zinc-800 animate-pulse" />
                  ))}
                </div>
              ) : leaderboardError ? (
                <p className="text-center text-xs font-mono text-red-400 py-8">{leaderboardError}</p>
              ) : leaderboardEntries.length === 0 ? (
                <p className="text-center text-xs font-mono text-zinc-500 uppercase tracking-widest py-8">
                  No approved entries yet for this competition.
                </p>
              ) : (
                leaderboardEntries.map((entry, index) => (
                  <div
                    key={entry.id}
                    className={`flex items-center gap-4 p-3 sm:p-4 rounded-lg border ${
                      index === 0
                        ? "bg-emerald-500/5 border-emerald-500/30"
                        : "bg-[#161616] border-zinc-900"
                    }`}
                  >
                    {/* Rank number */}
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
                        index === 0
                          ? "bg-emerald-500 text-black"
                          : index === 1
                          ? "bg-zinc-400 text-black"
                          : index === 2
                          ? "bg-amber-700 text-white"
                          : "bg-zinc-800 text-zinc-400"
                      }`}
                    >
                      {index + 1}
                    </div>

                    {/* 🆕 Video thumbnail - click to open a bigger, easier-to-watch popup */}
                    <button
                      type="button"
                      onClick={() => entry.video_url && setPlayingVideo({ url: entry.video_url, name: entry.name })}
                      disabled={!entry.video_url}
                      className="relative flex-shrink-0 w-20 h-14 sm:w-24 sm:h-16 rounded-md overflow-hidden bg-black border border-zinc-800 group/thumb disabled:cursor-default"
                    >
                      {entry.video_url ? (
                        <>
                          <video
                            src={entry.video_url}
                            muted
                            preload="metadata"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/25 group-hover/thumb:bg-black/40 transition-colors flex items-center justify-center">
                            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 flex items-center justify-center text-black text-xs shadow-md">
                              ▶
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-zinc-700 text-lg">
                          🎬
                        </div>
                      )}
                    </button>

                    {/* Name + marks */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">{entry.name}</p>
                      <p className="text-[10px] font-mono text-zinc-500">
                        {entry.judge_count > 0
                          ? `Judged by ${entry.judge_count} ${entry.judge_count === 1 ? "judge" : "judges"}`
                          : "Not yet judged"}
                      </p>
                    </div>

                    {/* Average mark */}
                    <div className="flex-shrink-0 text-right">
                      {entry.marks !== null ? (
                        <span className="font-mono text-sm sm:text-base font-black text-emerald-400">
                          {entry.marks}
                          <span className="text-[10px] text-zinc-500">/100</span>
                        </span>
                      ) : (
                        <span className="font-mono text-[10px] text-zinc-600 uppercase tracking-wider">
                          Pending
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* 🆕 BIGGER VIDEO POPUP - opened from a leaderboard thumbnail, easier to watch */}
      {playingVideo && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPlayingVideo(null);
          }}
        >
          <div className="w-full max-w-2xl bg-black border border-zinc-800 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-[#161616]">
              <p className="text-sm font-bold text-white truncate pr-4">{playingVideo.name}'s Talent Video</p>
              <button
                onClick={() => setPlayingVideo(null)}
                className="text-zinc-400 hover:text-white w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors flex-shrink-0"
              >
                ✕
              </button>
            </div>
            <video
              src={playingVideo.url}
              controls
              autoPlay
              className="w-full max-h-[75vh] bg-black"
              playsInline
            />
          </div>
        </div>
      )}

      <Footer />
      <TalentChatbot />
    </div>
  );
}