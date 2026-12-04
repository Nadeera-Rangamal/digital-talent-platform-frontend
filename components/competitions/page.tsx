"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import HeaderNavigation from "../layout/Navbar";
import Footer from "../layout/Footer";
import ProfileNavHeader from "../layout/ProfileNavHeader";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

type CompetitionStatus = "All" | "Active" | "Upcoming" | "Closed";

interface Competition {
  id: number | string;
  title: string;
  subtitle?: string;
  category: string;
  description?: string;
  prizePool: string;
  startDate: string;
  endDate: string;
  status: "Active" | "Upcoming" | "Closed";
  participantsCount: number;
  coverImage?: string | null;
}

const STATUS_STYLE: Record<
  "Active" | "Upcoming" | "Closed",
  { dot: string; badgeBg: string; badgeText: string; label: string }
> = {
  Active: {
    dot: "bg-emerald-400",
    badgeBg: "bg-emerald-500/15 border-emerald-500/40",
    badgeText: "text-emerald-300",
    label: "Live & Open",
  },
  Upcoming: {
    dot: "bg-[#F0A500]",
    badgeBg: "bg-[#F0A500]/15 border-[#F0A500]/40",
    badgeText: "text-[#F0A500]",
    label: "Upcoming",
  },
  Closed: {
    dot: "bg-zinc-500",
    badgeBg: "bg-zinc-800 border-zinc-700",
    badgeText: "text-zinc-400",
    label: "Concluded",
  },
};

export default function CompetitionsListingPage() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<CompetitionStatus>("All");

  useEffect(() => {
    const fetchCompetitions = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`${API_URL}/competitions`);
        if (!res.ok) throw new Error("Failed to load competitions.");
        const data = await res.json();
        setCompetitions(Array.isArray(data) ? data : data.competitions || []);
        setError(null);
      } catch (err) {
        setError("Unable to load competitions right now. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCompetitions();
  }, []);

  const filteredCompetitions = competitions.filter(
    (comp) => activeFilter === "All" || comp.status === activeFilter
  );

  const activeCount = competitions.filter((c) => c.status === "Active").length;
  const upcomingCount = competitions.filter((c) => c.status === "Upcoming").length;
  const closedCount = competitions.filter((c) => c.status === "Closed").length;

  const STATUS_FILTERS: CompetitionStatus[] = ["All", "Active", "Upcoming", "Closed"];

  return (
    <div className="bg-[#0D0D0D] text-[#F5F0E8] min-h-screen font-sans selection:bg-[#F0A500] selection:text-black antialiased flex flex-col justify-between">
      <HeaderNavigation />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-20 space-y-8">
<ProfileNavHeader />
        {/* HERO / BANNER — matches dashboard's ambient glow header style */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#161616] to-[#0d0d0d] border border-zinc-800 rounded-2xl p-6 sm:p-8 md:p-10">
          <div className="absolute top-0 right-0 w-56 sm:w-80 h-56 sm:h-80 bg-[#F0A500]/8 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#F0A500]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-[#F0A500] uppercase bg-[#F0A500]/5 border border-[#F0A500]/10 px-3 py-1 rounded-full">
              // ACTIVE ARENAS & CHALLENGES
            </span>
            <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
              Prove Your <span className="text-[#F0A500]">Superiority</span>
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-xl leading-relaxed">
              Admin-curated high-stakes competitions. Submit your best work, benchmark
              against global talent, and claim uncompromised rewards.
            </p>
          </div>
        </section>

        {/* FILTER PILLS + TOTAL COUNT */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {STATUS_FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`text-[10px] font-mono uppercase tracking-widest px-3 py-1.5 rounded-full border transition-colors ${
                  activeFilter === filter
                    ? "bg-[#F0A500] text-black border-[#F0A500] font-bold"
                    : "text-zinc-400 border-zinc-800 hover:border-zinc-600"
                }`}
              >
                {filter}
                {filter !== "All" && (
                  <span className="ml-1 opacity-70">
                    (
                    {filter === "Active"
                      ? activeCount
                      : filter === "Upcoming"
                      ? upcomingCount
                      : closedCount}
                    )
                  </span>
                )}
              </button>
            ))}
          </div>
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
            Total Arenas: {competitions.length}
          </span>
        </div>

        {/* COMPETITIONS GRID */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-[4/5] rounded-xl bg-zinc-900 border border-zinc-800 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="p-10 text-center font-mono text-xs border border-dashed border-red-900/50 rounded-xl bg-red-950/10 space-y-2">
            <div className="text-3xl mb-2">⚠️</div>
            <p className="text-red-400">{error}</p>
          </div>
        ) : filteredCompetitions.length === 0 ? (
          <div className="p-10 text-center font-mono text-xs border border-dashed border-zinc-800 rounded-xl bg-[#111] space-y-3">
            <div className="text-3xl mb-2">🏆</div>
            <p className="text-zinc-400">
              NO BATTLEGROUNDS FOUND MATCHING THIS CRITERIA.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredCompetitions.map((comp) => {
              const style = STATUS_STYLE[comp.status];
              const isActive = comp.status === "Active";

              return (
                <div
                  key={comp.id}
                  className={`group relative bg-[#111] border rounded-xl overflow-hidden flex flex-col transition-all duration-300 ${
                    isActive
                      ? "border-zinc-800 hover:border-[#F0A500]/50 hover:shadow-xl hover:shadow-[#F0A500]/5"
                      : "border-zinc-900"
                  }`}
                >
                  {/* Cover Image */}
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-900 border-b border-zinc-900">
                    {comp.coverImage ? (
                      <img
                        src={comp.coverImage}
                        alt={comp.title}
                        className={`w-full h-full object-cover transition-transform duration-500 ${
                          isActive ? "group-hover:scale-105" : "grayscale-[35%] opacity-70"
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-700 text-3xl bg-gradient-to-br from-zinc-900 to-black">
                        🏆
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent pointer-events-none" />

                    {/* Status Badge */}
                    <span
                      className={`absolute top-2.5 left-2.5 flex items-center gap-1.5 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded-full border backdrop-blur-sm ${style.badgeBg} ${style.badgeText}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${style.dot} ${isActive ? "animate-pulse" : ""}`} />
                      {style.label}
                    </span>

                    {/* Category Badge */}
                    <span className="absolute top-2.5 right-2.5 text-[9px] font-mono px-2 py-1 rounded-md bg-black/60 border border-white/10 text-zinc-300 backdrop-blur-sm uppercase tracking-widest">
                      {comp.category}
                    </span>

                    {/* Title over media */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h2 className="text-base font-black uppercase tracking-wide text-white leading-tight drop-shadow-lg group-hover:text-[#F0A500] transition-colors">
                        {comp.title}
                      </h2>
                      {comp.subtitle && (
                        <p className="text-[10px] font-mono text-zinc-400 mt-0.5 truncate">
                          {comp.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                    {comp.description && (
                      <p className="text-xs text-zinc-400 font-light line-clamp-2 leading-relaxed">
                        {comp.description}
                      </p>
                    )}

                    <div className="space-y-2.5 pt-3 border-t border-zinc-900">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[10px] uppercase text-zinc-500 tracking-wider">
                          Price Pool
                        </span>
                        <span className="text-xs font-black text-[#F0A500] font-mono tracking-tight">
                          {comp.prizePool}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
                        <span>Timeline</span>
                        <span className="text-zinc-400">
                          {comp.startDate} — {comp.endDate}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
                        <span>Contenders</span>
                        <span className="text-white font-bold">{comp.participantsCount}</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="p-4 pt-0">
  <Link
    href={
      comp.status === "Active"
        ? `/competition/${comp.id}`
        : `/competition/${comp.id}`
    }
    className={`w-full block text-center font-mono text-[10px] uppercase tracking-widest py-2.5 rounded-lg font-bold transition-all ${
      comp.status === "Active"
        ? "bg-[#F0A500] hover:bg-[#d49100] text-black"
        : comp.status === "Upcoming"
        ? "border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600"
        : "bg-zinc-950 text-zinc-600 cursor-not-allowed pointer-events-none border border-zinc-900"
    }`}
  >
    {comp.status === "Active" && "Enter Arena ➔"}
    {comp.status === "Upcoming" && "View Prerequisites"}
    {comp.status === "Closed" && "Arena Closed"}
  </Link>
</div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}