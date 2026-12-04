"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/Navbar";
import TalentChatbot from "../chatbot/TalentChatbot";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

interface CompetitionDetail {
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
  rules: string[];
}

export default function CompetitionDetailPage() {
  const params = useParams();
  const competitionId = params?.id as string;

  // Competition Data State (backend eken ganna)
  const [competition, setCompetition] = useState<CompetitionDetail | null>(null);
  const [isLoadingCompetition, setIsLoadingCompetition] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Form States
  const [submissionTitle, setSubmissionTitle] = useState("");
  const [submissionDesc, setSubmissionDesc] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!competitionId) return;

    const fetchCompetition = async () => {
      try {
        setIsLoadingCompetition(true);
        const res = await fetch(`${API_URL}/competitions/${competitionId}`);
        if (!res.ok) throw new Error("Failed to load competition.");
        const data = await res.json();
        setCompetition(data);
        setLoadError(null);
      } catch (err) {
        setLoadError("Unable to load this competition right now. Please try again later.");
      } finally {
        setIsLoadingCompetition(false);
      }
    };

    fetchCompetition();
  }, [competitionId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setVideoFile(e.target.files[0]);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoFile) return alert("Please select a video file.");

    setIsSubmitting(true);

    // Simulating API Upload Fetch Request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 3000);
  };

  // Loading State - competition data eka fetch wena welawe
  if (isLoadingCompetition) {
    return (
      <div className="bg-[#0D0D0D] text-[#F5F0E8] min-h-screen font-sans flex flex-col justify-between">
        <HeaderNavigation />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Loading competition...
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  // Error / Not Found State
  if (loadError || !competition) {
    return (
      <div className="bg-[#0D0D0D] text-[#F5F0E8] min-h-screen font-sans flex flex-col justify-between">
        <HeaderNavigation />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-xs font-mono uppercase tracking-widest text-red-400">
            {loadError || "Competition not found."}
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-[#0D0D0D] text-[#F5F0E8] min-h-screen font-sans selection:bg-emerald-500 selection:text-black antialiased flex flex-col justify-between">
      <HeaderNavigation />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 pt-32 pb-24 relative z-10">
        {/* Subtle Grid backdrop overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_30%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* ════════════════════════════════════════════════
             LEFT COLUMN: DYNAMIC COMPETITION SUMMARY & RULES
          ════════════════════════════════════════════════ */}
          <div className="lg:col-span-5 space-y-8">
            {/* Back Button */}
            <Link
              href="/competition"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
            >
              ← Back to Arenas
            </Link>

            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-emerald-400 uppercase bg-emerald-500/5 border border-emerald-500/10 px-3 py-1">
                // SECURE SUBMISSION PORTAL
              </div>
              <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-tight">
                {competition.title}
              </h1>
              <p className="text-xs font-mono text-zinc-500 uppercase">
                Arena Genre: {competition.category}
              </p>
            </div>

            {/* Quick Stats Panel */}
            <div className="grid grid-cols-2 gap-4 border-t border-b border-zinc-900 py-4 font-mono">
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
                  Grand Reward
                </div>
                <div className="text-sm font-bold text-emerald-400 mt-1">
                  {competition.prizePool}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
                  Closing Date
                </div>
                <div className="text-sm font-bold text-white mt-1">
                  {competition.endDate}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
                  Active Contenders
                </div>
                <div className="text-sm font-bold text-white mt-1">
                  {competition.participantsCount}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
                  Status
                </div>
                <div
                  className={`text-sm font-bold mt-1 font-mono ${
                    competition.status === "Active"
                      ? "text-emerald-400"
                      : competition.status === "Upcoming"
                      ? "text-amber-400"
                      : "text-zinc-500"
                  }`}
                >
                  {competition.status}
                </div>
              </div>
            </div>

            {/* Submission Guidelines */}
            <div className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                // CRITICAL PREREQUISITES
              </h3>
              <ul className="space-y-3 list-none p-0 m-0">
                {competition.rules?.map((rule, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-zinc-500 font-light flex items-start gap-2 leading-relaxed"
                  >
                    <span className="text-emerald-500 font-mono text-[11px] shrink-0">
                      0{idx + 1}.
                    </span>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ════════════════════════════════════════════════
             RIGHT COLUMN: AUTHENTICATION CHECK & UPLOAD FORM
          ════════════════════════════════════════════════ */}
          <div className="lg:col-span-7">

            {/* Competition Closed State */}
            {competition.status === "Closed" ? (
              <div className="bg-[#111] border border-zinc-900 p-8 sm:p-10 text-center space-y-6 relative rounded-xs">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-zinc-700" />
                <div className="w-12 h-12 bg-zinc-800/50 text-zinc-500 rounded-full flex items-center justify-center mx-auto text-xl">
                  ✕
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-black uppercase tracking-wider text-white">
                    Arena Concluded
                  </h3>
                  <p className="text-xs text-zinc-500 max-w-sm mx-auto font-light leading-relaxed">
                    This competition has ended. Submissions are no longer being
                    accepted for{" "}
                    <span className="text-zinc-300 font-medium">
                      {competition.title}
                    </span>
                    .
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    href="/competition"
                    className="bg-[#F5F0E8] text-black text-xs font-mono font-bold uppercase tracking-widest px-6 py-3.5 hover:bg-white transition-colors inline-block"
                  >
                    Explore Active Arenas
                  </Link>
                </div>
              </div>

            ) : competition.status === "Upcoming" ? (
              /* Upcoming State */
              <div className="bg-[#111] border border-zinc-900 p-8 sm:p-10 text-center space-y-6 relative rounded-xs">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-amber-500/60" />
                <div className="w-12 h-12 bg-amber-500/10 text-amber-400 rounded-full flex items-center justify-center mx-auto text-xl">
                  ⏳
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-black uppercase tracking-wider text-white">
                    Arena Opening Soon
                  </h3>
                  <p className="text-xs text-zinc-500 max-w-sm mx-auto font-light leading-relaxed">
                    This competition opens on{" "}
                    <span className="text-zinc-300 font-medium">
                      {competition.startDate}
                    </span>
                    . Review the prerequisites above and prepare your submission.
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    href="/competition"
                    className="border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white text-xs font-mono uppercase tracking-widest px-6 py-3.5 transition-all inline-block"
                  >
                    Back to Arenas
                  </Link>
                </div>
              </div>

            ) : !isLoggedIn ? (
              /* CASE 1: USER IS NOT LOGGED IN */
              <div className="bg-[#111] border border-zinc-900 p-8 sm:p-10 text-center space-y-6 relative rounded-xs">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-amber-500/60" />
                <div className="w-12 h-12 bg-amber-500/10 text-amber-400 rounded-full flex items-center justify-center mx-auto text-xl">
                  🔒
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-black uppercase tracking-wider text-white">
                    Authentication Required
                  </h3>
                  <p className="text-xs text-zinc-500 max-w-sm mx-auto font-light leading-relaxed">
                    You must claim an active identity or login to your existing
                    account before uploading submission reels into the ecosystem.
                  </p>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                  <Link
                    href="/login"
                    className="bg-[#F5F0E8] text-black text-xs font-mono font-bold uppercase tracking-widest px-6 py-3.5 hover:bg-white transition-colors text-center w-full sm:w-auto"
                  >
                    Go To Login Page
                  </Link>
                  <button
                    onClick={() => setIsLoggedIn(true)}
                    className="border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white text-xs font-mono uppercase tracking-widest px-6 py-3.5 transition-all w-full sm:w-auto"
                  >
                    Bypass (Test Form Mode)
                  </button>
                </div>
              </div>

            ) : isSuccess ? (
              /* CASE 2: SUCCESS STATE AFTER SUBMISSION */
              <div className="bg-[#111] border border-zinc-900 p-8 sm:p-10 text-center space-y-6 relative rounded-xs">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-emerald-500" />
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-xl">
                  ✓
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-black uppercase tracking-wider text-white">
                    Submission Transmitted
                  </h3>
                  <p className="text-xs text-zinc-500 max-w-sm mx-auto font-light leading-relaxed">
                    Your talent video file has been successfully uploaded and
                    cataloged under{" "}
                    <span className="text-zinc-300 font-medium">
                      {competition.title}
                    </span>
                    .
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    href="/competition"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono font-bold uppercase tracking-widest px-6 py-3.5 transition-colors inline-block"
                  >
                    Return To Arenas
                  </Link>
                </div>
              </div>

            ) : (
              /* CASE 3: USER IS LOGGED IN - SHOW ACTIVE UPLOAD FORM */
              <form
                onSubmit={handleFormSubmit}
                className="bg-[#111] border border-zinc-900 p-8 sm:p-10 space-y-6 relative rounded-xs transition-all hover:border-zinc-800"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-[#F5F0E8]/40" />

                <h2 className="text-xl font-black uppercase tracking-wide text-white mb-2">
                  Draft Submission Deck
                </h2>

                {/* Submission Title */}
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    Submission Title / Act Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Hyperion Carat Render v1"
                    value={submissionTitle}
                    onChange={(e) => setSubmissionTitle(e.target.value)}
                    className="w-full bg-[#0d0d0d] border border-zinc-800 text-white font-mono text-xs p-4 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-700"
                  />
                </div>

                {/* Submission Description */}
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    Concept Breakdown / Description
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Explain your approach, techniques used, and inspiration behind this entry..."
                    value={submissionDesc}
                    onChange={(e) => setSubmissionDesc(e.target.value)}
                    className="w-full bg-[#0d0d0d] border border-zinc-800 text-white text-xs p-4 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-700 resize-none font-light leading-relaxed"
                  />
                </div>

                {/* Custom Brutalist File Drag & Drop Field */}
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    Upload Talent Capture (Video Only)
                  </label>
                  <div className="relative border border-dashed border-zinc-800 bg-[#0d0d0d] hover:border-zinc-700 transition-colors p-8 text-center cursor-pointer group">
                    <input
                      type="file"
                      required
                      accept="video/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    />
                    <div className="space-y-2 relative z-10">
                      <div className="text-2xl opacity-40 group-hover:scale-110 transition-transform inline-block">
                        🎥
                      </div>
                      <p className="text-xs font-mono text-zinc-400">
                        {videoFile
                          ? videoFile.name
                          : "DRAG & DROP OR BROWSE VIDEO FILE"}
                      </p>
                      <p className="text-[10px] text-zinc-600 uppercase font-mono tracking-tight">
                        {videoFile
                          ? `${(videoFile.size / (1024 * 1024)).toFixed(2)} MB`
                          : "MP4, MOV, OR WEBM UP TO 100MB"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full font-mono text-xs uppercase tracking-widest font-bold py-4 transition-all duration-300 shadow-lg ${
                    isSubmitting
                      ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                      : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-950/20"
                  }`}
                >
                  {isSubmitting
                    ? "Transmitting Media Pack..."
                    : "Deploy Submission Reel"}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <TalentChatbot />
    </div>
  );
}