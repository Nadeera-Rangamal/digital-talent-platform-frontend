"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface JudgeData {
  name: string;
  email: string;
  phone: string;
  address: string;
  qualification: string;
  status: string;
}

interface TalentItem {
  id: string;
  userName: string;
  userAvatar: string;
  category: string;
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  status: "Pending" | "Published" | "Rejected";
  likes: number;
  views: number;
  location: string;
  uploadedAt: string;
}

// 🆕 Approved competition entry (talent video submitted for a competition)
interface CompetitionEntryItem {
  id: string;
  name: string;
  address: string;
  phone?: string;
  message?: string;
  video_url: string | null;
  marks: number | null;
  created_at?: string;
  competition_id: string;
  competition_title: string;
  competition_category?: string;
}

const CATEGORIES = ["Music", "Dance", "Acting", "Visual Arts", "Comedy", "Sports"];
const API_BASE = "http://localhost:8000/api";

export default function JudgeDashboard() {
  const [judge, setJudge] = useState<JudgeData | null>(null);
  const [activeTab, setActiveTab] = useState<"profile" | "publish" | "review" | "competitionEntries">("profile");
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("role");
    const storedUser = localStorage.getItem("user");

    // role eka "judge" nathnam, meka access karanna denne na - login pageta yawanawa
    if (role !== "judge" || !storedUser) {
      router.push("/login");
      return;
    }

    setJudge(JSON.parse(storedUser));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    router.push("/login");
  };

  if (!judge) {
    return (
      <div className="bg-[#16191D] text-[#F5F0E8] min-h-screen flex items-center justify-center font-mono text-xs uppercase tracking-widest text-zinc-500">
        Verifying credentials...
      </div>
    );
  }

  return (
    <div className="bg-[#16191D] text-[#F5F0E8] min-h-screen font-sans selection:bg-emerald-500 selection:text-black antialiased relative overflow-x-hidden">
      {/* Background grid + glow, consistent with login page */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E2226_1px,transparent_1px),linear-gradient(to_bottom,#1E2226_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/5 w-80 h-80 bg-amber-400/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 py-12 space-y-8">

        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-zinc-800/60 pb-6">
          <div className="space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
              Judge Panel
            </span>
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
              Welcome, <span className="font-serif italic font-light bg-gradient-to-r from-emerald-400 to-amber-300 bg-clip-text text-transparent lowercase">{judge.name}</span>
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 hover:text-rose-400 border border-zinc-800/70 hover:border-rose-500/40 rounded-lg px-4 py-2 transition-colors"
          >
            Logout
          </button>
        </div>

        {/* TABS */}
        <div className="flex items-center gap-2 border-b border-zinc-800/60 flex-wrap">
          <TabButton label="Profile" active={activeTab === "profile"} onClick={() => setActiveTab("profile")} />
          <TabButton label="Publish Competition" active={activeTab === "publish"} onClick={() => setActiveTab("publish")} />
          <TabButton label="Review Talents" active={activeTab === "review"} onClick={() => setActiveTab("review")} />
          {/* 🆕 Competition Entries tab */}
          <TabButton label="Competition Entries" active={activeTab === "competitionEntries"} onClick={() => setActiveTab("competitionEntries")} />
        </div>

        {/* TAB CONTENT */}
        {activeTab === "profile" && <ProfileTab judge={judge} />}
        {activeTab === "publish" && <PublishCompetitionTab />}
        {activeTab === "review" && <ReviewTalentsTab />}
        {activeTab === "competitionEntries" && <CompetitionEntriesTab />}

      </div>
    </div>
  );
}

/* ---------------------------------------------------------- */
/* TAB BUTTON                                                  */
/* ---------------------------------------------------------- */
function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`font-mono text-[11px] uppercase tracking-widest px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
        active
          ? "border-emerald-500 text-white"
          : "border-transparent text-zinc-500 hover:text-zinc-300"
      }`}
    >
      {label}
    </button>
  );
}

/* ---------------------------------------------------------- */
/* PROFILE TAB                                                 */
/* ---------------------------------------------------------- */
function ProfileTab({ judge }: { judge: JudgeData }) {
  return (
    <div className="space-y-8 pt-2">
      {/* STATUS BADGE */}
      <div className="flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-lg border ${
            judge.status === "active"
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/40"
              : "bg-rose-500/10 text-rose-400 border-rose-500/40"
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${judge.status === "active" ? "bg-emerald-400" : "bg-rose-400"}`} />
          {judge.status === "active" ? "Active Judge" : "Inactive Judge"}
        </span>
      </div>

      {/* PROFILE CARD */}
      <div className="bg-[#1C2024]/95 border border-zinc-800/70 rounded-lg p-6 sm:p-8 space-y-6">
        <h2 className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 border-b border-zinc-800/60 pb-3">
          Judge Profile
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1">
            <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Email Address
            </span>
            <span className="text-sm text-white font-light">{judge.email}</span>
          </div>

          <div className="space-y-1">
            <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Phone
            </span>
            <span className="text-sm text-white font-light">{judge.phone || "—"}</span>
          </div>

          <div className="space-y-1 sm:col-span-2">
            <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Address
            </span>
            <span className="text-sm text-white font-light">{judge.address || "—"}</span>
          </div>

          <div className="space-y-1 sm:col-span-2">
            <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Qualification / Expertise
            </span>
            <span className="text-sm text-white font-light leading-relaxed">{judge.qualification || "—"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- */
/* PUBLISH COMPETITION TAB                                     */
/* ---------------------------------------------------------- */
function PublishCompetitionTab() {
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    category: CATEGORIES[0],
    description: "",
    prize_pool: "",
    start_date: "",
    end_date: "",
    status: "Upcoming",
  });
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const token = localStorage.getItem("token");
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      if (coverImage) data.append("cover_image", coverImage);

      const response = await fetch(`${API_BASE}/competitions`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      const result = await response.json();

      if (response.ok) {
        setFeedback({ type: "success", message: "Competition published successfully!" });
        setForm({
          title: "",
          subtitle: "",
          category: CATEGORIES[0],
          description: "",
          prize_pool: "",
          start_date: "",
          end_date: "",
          status: "Upcoming",
        });
        setCoverImage(null);
      } else {
        setFeedback({ type: "error", message: result.message || "Failed to publish competition." });
      }
    } catch (err) {
      setFeedback({ type: "error", message: "Server connection failed. Check your backend." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-2 space-y-6">
      <div className="bg-[#1C2024]/95 border border-zinc-800/70 rounded-lg p-6 sm:p-8 space-y-6 max-w-2xl">
        <h2 className="font-mono text-[10px] uppercase tracking-widest text-amber-300 border-b border-zinc-800/60 pb-3">
          Publish a New Competition
        </h2>

        {feedback && (
          <div
            className={`text-xs font-mono px-4 py-3 rounded-lg border ${
              feedback.type === "success"
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/40"
                : "bg-rose-500/10 text-rose-400 border-rose-500/40"
            }`}
          >
            {feedback.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full bg-[#16191D] border border-zinc-800/70 text-white font-mono text-xs p-3 outline-none focus:border-emerald-500 rounded-lg"
              placeholder="e.g. National Dance Championship 2026"
            />
          </div>

          <div className="space-y-2">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">Subtitle</label>
            <input
              type="text"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="w-full bg-[#16191D] border border-zinc-800/70 text-white font-mono text-xs p-3 outline-none focus:border-emerald-500 rounded-lg"
              placeholder="Optional tagline"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full bg-[#16191D] border border-zinc-800/70 text-white font-mono text-xs p-3 outline-none focus:border-emerald-500 rounded-lg"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">Price Pool</label>
              <input
                type="text"
                required
                value={form.prize_pool}
                onChange={(e) => setForm({ ...form, prize_pool: e.target.value })}
                className="w-full bg-[#16191D] border border-zinc-800/70 text-white font-mono text-xs p-3 outline-none focus:border-emerald-500 rounded-lg"
                placeholder="e.g. Rs. 500,000"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">Description</label>
            <textarea
              required
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full bg-[#16191D] border border-zinc-800/70 text-white font-mono text-xs p-3 outline-none focus:border-emerald-500 rounded-lg resize-none"
              placeholder="Describe the competition..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">Start Date</label>
              <input
                type="date"
                required
                value={form.start_date}
                onChange={(e) => setForm({ ...form, start_date: e.target.value })}
                className="w-full bg-[#16191D] border border-zinc-800/70 text-white font-mono text-xs p-3 outline-none focus:border-emerald-500 rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <label className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">End Date</label>
              <input
                type="date"
                required
                value={form.end_date}
                onChange={(e) => setForm({ ...form, end_date: e.target.value })}
                className="w-full bg-[#16191D] border border-zinc-800/70 text-white font-mono text-xs p-3 outline-none focus:border-emerald-500 rounded-lg"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">Cover Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setCoverImage(e.target.files?.[0] || null)}
              className="w-full bg-[#16191D] border border-zinc-800/70 text-zinc-400 font-mono text-xs p-3 outline-none focus:border-emerald-500 rounded-lg file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:bg-emerald-500/10 file:text-emerald-400 file:font-mono file:text-[10px] file:uppercase file:tracking-widest"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className={`w-full text-white font-mono text-xs uppercase tracking-widest font-bold py-3.5 border rounded-lg transition-all ${
              submitting
                ? "bg-emerald-800 border-emerald-700 opacity-70 cursor-not-allowed"
                : "bg-gradient-to-r from-emerald-600 to-emerald-500 border-emerald-400/50 hover:from-emerald-500 hover:to-amber-500"
            }`}
          >
            {submitting ? "Publishing..." : "Publish Competition"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- */
/* REVIEW TALENTS TAB                                           */
/* ---------------------------------------------------------- */
function ReviewTalentsTab() {
  const [talents, setTalents] = useState<TalentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<"All" | "Pending" | "Published" | "Rejected">("All");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchTalents = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const query = statusFilter !== "All" ? `?status=${statusFilter}` : "";
      const response = await fetch(`${API_BASE}/judge/talents${query}`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.json();
      if (response.ok && result.success) {
        setTalents(result.talents);
      }
    } catch (err) {
      console.error("Failed to fetch talents:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTalents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleStatusUpdate = async (id: string, status: "Published" | "Rejected") => {
    setUpdatingId(id);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE}/talents/${id}/status`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (response.ok) {
        setTalents((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="pt-2 space-y-6">
      {/* FILTER */}
      <div className="flex items-center gap-2 flex-wrap">
        {(["All", "Pending", "Published", "Rejected"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`font-mono text-[10px] uppercase tracking-widest px-4 py-2 rounded-lg border transition-colors ${
              statusFilter === s
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/40"
                : "text-zinc-500 border-zinc-800/70 hover:text-zinc-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest">Loading submissions...</p>
      ) : talents.length === 0 ? (
        <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest">No talent submissions found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {talents.map((talent) => (
            <div key={talent.id} className="bg-[#1C2024]/95 border border-zinc-800/70 rounded-lg overflow-hidden flex flex-col">
              {/* MEDIA PREVIEW */}
              <div className="aspect-video bg-black relative">
                {talent.mediaType === "video" ? (
                  <video src={talent.mediaUrl} controls className="w-full h-full object-cover" />
                ) : (
                  <img src={talent.mediaUrl} alt={talent.title} className="w-full h-full object-cover" />
                )}
                <span
                  className={`absolute top-2 right-2 font-mono text-[9px] uppercase tracking-widest px-2 py-1 rounded-md border ${
                    talent.status === "Published"
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                      : talent.status === "Rejected"
                      ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                      : "bg-amber-500/20 text-amber-300 border-amber-500/40"
                  }`}
                >
                  {talent.status}
                </span>
              </div>

              {/* INFO */}
              <div className="p-4 space-y-2 flex-1 flex flex-col">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white truncate">{talent.title}</h3>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 shrink-0 ml-2">
                    {talent.category}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 font-light line-clamp-2 flex-1">{talent.description}</p>
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 pt-1">
                  <span>By {talent.userName}</span>
                  <span>{talent.views} views · {talent.likes} likes</span>
                </div>

                {/* ACTIONS - Pending witharai review karanna oni */}
                {talent.status === "Pending" && (
                  <div className="flex gap-2 pt-3">
                    <button
                      onClick={() => handleStatusUpdate(talent.id, "Published")}
                      disabled={updatingId === talent.id}
                      className="flex-1 font-mono text-[10px] uppercase tracking-widest text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/10 rounded-lg py-2 transition-colors disabled:opacity-50"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(talent.id, "Rejected")}
                      disabled={updatingId === talent.id}
                      className="flex-1 font-mono text-[10px] uppercase tracking-widest text-rose-400 border border-rose-500/40 hover:bg-rose-500/10 rounded-lg py-2 transition-colors disabled:opacity-50"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------- */
/* 🆕 COMPETITION ENTRIES TAB — approved videos + marking      */
/* ---------------------------------------------------------- */
function CompetitionEntriesTab() {
  const [entries, setEntries] = useState<CompetitionEntryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [marksInput, setMarksInput] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ id: string; type: "success" | "error"; message: string } | null>(null);

  const fetchEntries = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE}/judge/competition-entries`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.json();
      if (response.ok && result.success) {
        setEntries(result.entries);
        // marks input fields default values ekata pre-fill karanawa
        const initialMarks: Record<string, string> = {};
        result.entries.forEach((e: CompetitionEntryItem) => {
          initialMarks[e.id] = e.marks !== null ? String(e.marks) : "";
        });
        setMarksInput(initialMarks);
      }
    } catch (err) {
      console.error("Failed to fetch competition entries:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleMarksChange = (id: string, value: string) => {
    // 0-100 witharai allow karanawa
    if (value === "" || (/^\d{0,3}$/.test(value) && Number(value) <= 100)) {
      setMarksInput((prev) => ({ ...prev, [id]: value }));
    }
  };

  const handleSaveMarks = async (id: string) => {
    const value = marksInput[id];

    if (value === "" || value === undefined) {
      setFeedback({ id, type: "error", message: "Enter a mark between 0-100 first." });
      return;
    }

    setSavingId(id);
    setFeedback(null);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE}/competition-entries/${id}/marks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ marks: Number(value) }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, marks: Number(value) } : e)));
        setFeedback({ id, type: "success", message: "Marks saved!" });
      } else {
        setFeedback({ id, type: "error", message: result.message || "Could not save marks." });
      }
    } catch (err) {
      setFeedback({ id, type: "error", message: "Server connection failed." });
    } finally {
      setSavingId(null);
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  return (
    <div className="pt-2 space-y-6">
      <div className="space-y-1">
        <h2 className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
          Approved Competition Videos
        </h2>
        <p className="text-xs text-zinc-500 font-light">
          Watch each approved entry and give it a mark out of 100.
        </p>
      </div>

      {loading ? (
        <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest">Loading entries...</p>
      ) : entries.length === 0 ? (
        <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
          No approved competition entries yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {entries.map((entry) => (
            <div key={entry.id} className="bg-[#1C2024]/95 border border-zinc-800/70 rounded-lg overflow-hidden flex flex-col">
              {/* VIDEO */}
              <div className="aspect-video bg-black relative">
                {entry.video_url ? (
                  <video src={entry.video_url} controls className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-700 text-2xl">
                    🎬
                  </div>
                )}
                <span className="absolute top-2 left-2 font-mono text-[9px] uppercase tracking-widest px-2 py-1 rounded-md border bg-emerald-500/20 text-emerald-300 border-emerald-500/40">
                  Approved
                </span>
                {entry.marks !== null && (
                  <span className="absolute top-2 right-2 font-mono text-[9px] uppercase tracking-widest px-2 py-1 rounded-md border bg-amber-500/20 text-amber-300 border-amber-500/40">
                    {entry.marks}/100
                  </span>
                )}
              </div>

              {/* INFO */}
              <div className="p-4 space-y-2 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white truncate">{entry.name}</h3>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 shrink-0">
                    {entry.competition_category}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 font-light">{entry.competition_title}</p>
                {entry.message && (
                  <p className="text-xs text-zinc-500 font-light line-clamp-2">{entry.message}</p>
                )}
                <div className="font-mono text-[10px] text-zinc-500 pt-1">
                  <span>{entry.address}</span>
                  {entry.phone && <span> · {entry.phone}</span>}
                </div>

                {/* MARKING FORM */}
                <div className="pt-3 space-y-2">
                  <label className="block font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                    Give Marks (0-100)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={marksInput[entry.id] ?? ""}
                      onChange={(e) => handleMarksChange(entry.id, e.target.value)}
                      placeholder="e.g. 85"
                      className="w-20 bg-[#16191D] border border-zinc-800/70 text-white font-mono text-xs p-2.5 outline-none focus:border-emerald-500 rounded-lg text-center"
                    />
                    <button
                      onClick={() => handleSaveMarks(entry.id)}
                      disabled={savingId === entry.id}
                      className="flex-1 font-mono text-[10px] uppercase tracking-widest text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/10 rounded-lg py-2.5 transition-colors disabled:opacity-50"
                    >
                      {savingId === entry.id ? "Saving..." : entry.marks !== null ? "Update Mark" : "Save Mark"}
                    </button>
                  </div>

                  {feedback && feedback.id === entry.id && (
                    <p
                      className={`text-[10px] font-mono ${
                        feedback.type === "success" ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {feedback.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}