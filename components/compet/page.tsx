"use client";
import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import HeaderNavigation from "../layout/Navbar";
import Footer from "../layout/Footer";
import ProfileNavHeader from "../layout/ProfileNavHeader";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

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

export default function CompetitionEntryForm() {
  const params = useParams();
  const router = useRouter();
  const competitionId = params?.id as string;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [competition, setCompetition] = useState<Competition | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [video, setVideo] = useState<File | null>(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    if (!competitionId) return;
    const fetchCompetition = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`${API_URL}/competitions/${competitionId}`);
        if (!res.ok) throw new Error("Failed to load competition.");
        const data = await res.json();
        setCompetition(data);
        setError(null);
      } catch (err) {
        setError("Unable to load competition details. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchCompetition();
  }, [competitionId]);

  // Clean up the object URL when video changes or component unmounts
  useEffect(() => {
    if (!video) {
      setVideoPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(video);
    setVideoPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [video]);

  // Auto-dismiss the error banner after a few seconds
  useEffect(() => {
    if (!submitError) return;
    const t = setTimeout(() => setSubmitError(null), 5000);
    return () => clearTimeout(t);
  }, [submitError]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    setVideo(file);
  };

  const handleRemoveVideo = () => {
    setVideo(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!video) {
      setSubmitError("Please upload your talent video before submitting.");
      return;
    }

    const token = localStorage.getItem("token"); // check the key your login flow actually uses
    if (!token) {
      setSubmitError("Please log in before submitting your entry.");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("address", address);
    if (phone) formData.append("phone", phone);
    if (message) formData.append("message", message);
    formData.append("video", video);

    try {
      setSubmitting(true);
      const res = await fetch(`${API_URL}/competitions/${competitionId}/enter`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.message || "Something went wrong while submitting your entry.");
        return;
      }

      setSubmitSuccess(true);
      setTimeout(() => router.push(`/competition/${competitionId}`), 1800);
    } catch (err) {
      setSubmitError("Could not connect to the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0D0D0D] text-[#F5F0E8] min-h-screen font-sans antialiased flex flex-col justify-between">
      <HeaderNavigation />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-20 space-y-6 sm:space-y-8">
         <ProfileNavHeader />
        {isLoading ? (
          <div className="space-y-6 sm:space-y-8 animate-pulse">
            <div className="h-40 sm:h-48 rounded-2xl bg-zinc-900 border border-zinc-800" />
            <div className="h-96 rounded-2xl bg-zinc-900 border border-zinc-800" />
          </div>
        ) : error || !competition ? (
          <div className="p-8 sm:p-10 text-center font-mono text-xs border border-dashed border-red-900/50 rounded-2xl bg-red-950/10 space-y-2">
            <div className="text-3xl mb-2">⚠️</div>
            <p className="text-red-400">{error || "Competition could not be found."}</p>
          </div>
        ) : (
          <>
            {/* Auto-filled Competition Details */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#161616] to-[#0d0d0d] border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-3">
              <div className="absolute top-0 right-0 w-56 h-56 bg-[#F0A500]/8 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-3">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-[#F0A500] uppercase bg-[#F0A500]/5 border border-[#F0A500]/10 px-3 py-1 rounded-full">
                  // COMPETITION ENTRY FORM
                </span>
                <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                  {competition.title}
                </h1>
                {competition.subtitle && (
                  <p className="text-xs text-zinc-400 font-mono">{competition.subtitle}</p>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 mt-3 border-t border-zinc-800/80">
                  <div>
                    <p className="text-[9px] sm:text-[10px] text-zinc-500 uppercase font-mono tracking-wider">
                      Category
                    </p>
                    <p className="text-xs sm:text-sm text-white font-medium mt-0.5">
                      {competition.category}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-[10px] text-zinc-500 uppercase font-mono tracking-wider">
                      Prize Pool
                    </p>
                    <p className="text-xs sm:text-sm text-[#F0A500] font-bold mt-0.5">
                      {competition.prizePool}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-[10px] text-zinc-500 uppercase font-mono tracking-wider">
                      Start
                    </p>
                    <p className="text-xs sm:text-sm text-white font-medium mt-0.5">
                      {competition.startDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-[10px] text-zinc-500 uppercase font-mono tracking-wider">
                      End
                    </p>
                    <p className="text-xs sm:text-sm text-white font-medium mt-0.5">
                      {competition.endDate}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Entry Form */}
            <form
              onSubmit={handleSubmit}
              className="bg-[#111] border border-zinc-800 rounded-2xl p-5 sm:p-8 space-y-5 sm:space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider">
                    Full Name <span className="text-[#F0A500]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-[#F0A500] focus:ring-1 focus:ring-[#F0A500]/40"
                    placeholder="e.g. John Doe"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-[#F0A500] focus:ring-1 focus:ring-[#F0A500]/40"
                    placeholder="07X XXX XXXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider">
                  Address <span className="text-[#F0A500]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#0D0D0D] border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-[#F0A500] focus:ring-1 focus:ring-[#F0A500]/40"
                  placeholder="No 12, Galle Road, Colombo"
                />
              </div>

              {/* Talent Video Upload */}
              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider">
                  Talent Video <span className="text-[#F0A500]">*</span>
                </label>

                {!video ? (
                  <label
                    htmlFor="talent-video-input"
                    className="flex flex-col items-center justify-center gap-2 w-full border-2 border-dashed border-zinc-800 rounded-xl px-4 py-8 sm:py-10 cursor-pointer transition-colors hover:border-[#F0A500]/50 hover:bg-[#F0A500]/[0.03] text-center"
                  >
                    <span className="text-3xl">🎬</span>
                    <span className="text-xs sm:text-sm text-zinc-300 font-medium">
                      Click to upload your talent video
                    </span>
                    <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider">
                      MP4, MOV, AVI or MKV — up to 50MB
                    </span>
                    <input
                      id="talent-video-input"
                      ref={fileInputRef}
                      type="file"
                      required
                      accept="video/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="border border-zinc-800 rounded-xl overflow-hidden bg-[#0D0D0D]">
                    <div className="relative bg-black">
                      {videoPreviewUrl && (
                        <video
                          src={videoPreviewUrl}
                          controls
                          className="w-full max-h-72 sm:max-h-80 object-contain bg-black"
                        />
                      )}
                      <button
                        type="button"
                        onClick={handleRemoveVideo}
                        className="absolute top-2 right-2 flex items-center justify-center w-7 h-7 rounded-full bg-black/70 border border-white/10 text-zinc-300 hover:text-white hover:bg-red-500/80 transition-colors text-sm backdrop-blur-sm"
                        aria-label="Remove video"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="flex items-center justify-between px-3.5 py-2.5 border-t border-zinc-900">
                      <span className="text-[11px] text-zinc-400 truncate max-w-[60%] font-mono">
                        {video.name}
                      </span>
                      <span className="text-[10px] text-zinc-600 font-mono uppercase tracking-wider">
                        {formatFileSize(video.size)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 tracking-wider">
                  Message <span className="text-zinc-600 normal-case">(optional)</span>
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="w-full bg-[#0D0D0D] border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-[#F0A500] focus:ring-1 focus:ring-[#F0A500]/40 resize-none"
                  placeholder="Tell the judges anything else you'd like them to know..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full text-center font-mono text-[11px] uppercase tracking-widest py-3.5 rounded-lg font-bold bg-[#F0A500] hover:bg-[#d49100] text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Entry ➔"
                )}
              </button>
            </form>
          </>
        )}
      </main>

      {/* Toast-style alert banners */}
      <div className="fixed inset-x-0 bottom-4 sm:bottom-6 z-50 flex flex-col items-center gap-2 px-4 pointer-events-none">
        {submitError && (
          <div className="pointer-events-auto flex items-center gap-3 w-full sm:w-auto max-w-md bg-[#1a0d0d] border border-red-900/60 rounded-xl px-4 py-3 shadow-2xl shadow-black/50 animate-[fadeIn_0.2s_ease-out]">
            <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-red-500/15 text-red-400 text-xs">
              ✕
            </span>
            <p className="text-xs sm:text-sm text-red-300 leading-snug">{submitError}</p>
          </div>
        )}
        {submitSuccess && (
          <div className="pointer-events-auto flex items-center gap-3 w-full sm:w-auto max-w-md bg-[#0d1a12] border border-emerald-900/60 rounded-xl px-4 py-3 shadow-2xl shadow-black/50 animate-[fadeIn_0.2s_ease-out]">
            <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-400 text-xs">
              ✓
            </span>
            <div className="leading-snug">
              <p className="text-xs sm:text-sm text-emerald-300 font-medium">
                Entry submitted successfully!
              </p>
              <p className="text-[10px] text-emerald-500/70 font-mono">Redirecting...</p>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}