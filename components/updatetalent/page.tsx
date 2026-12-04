"use client";
import React, { useRef, useState } from "react";
import Link from "next/link";
import HeaderNavigation from "../layout/Navbar";
import Footer from "../layout/Footer";
import ProfileNavHeader from "@/components/layout/ProfileNavHeader";

/* ─────────────────────────────────────────────────────
   TYPES
───────────────────────────────────────────────────── */
type TalentCategory = "Music" | "Dance" | "Acting" | "Visual Arts" | "Comedy" | "Sports";

type TalentFormData = {
  title: string;
  description: string;
  category: TalentCategory | "";
  location: string;
  mediaFile: File | null;
  mediaPreview: string | null;
  mediaType: "image" | "video" | null;
  tags: string[];
};

const CATEGORIES: TalentCategory[] = ["Music", "Dance", "Acting", "Visual Arts", "Comedy", "Sports"];

const CAT_COLOR: Record<string, string> = {
  Music: "#F0A500",
  Dance: "#FF3D68",
  Acting: "#7DD3FC",
  "Visual Arts": "#4ADE80",
  Comedy: "#FACC15",
  Sports: "#FB7185",
};

const CRIMSON = "#C7361B";
const MAX_TAGS = 6;

/* ─────────────────────────────────────────────────────
   PAGE
───────────────────────────────────────────────────── */
export default function UploadTalentPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<TalentFormData>({
    title: "",
    description: "",
    category: "",
    location: "",
    mediaFile: null,
    mediaPreview: null,
    mediaType: null,
    tags: [],
  });

  const [tagInput, setTagInput] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const accent = form.category ? CAT_COLOR[form.category] : "#F0A500";

  /* ---------- helpers ---------- */
  function update<K extends keyof TalentFormData>(key: K, value: TalentFormData[K]) {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => ({ ...prev, [key]: "" }));
  }

  function handleFile(file: File | undefined | null) {
    if (!file) return;
    const isVideo = file.type.startsWith("video/");
    const isImage = file.type.startsWith("image/");
    if (!isVideo && !isImage) {
      setErrors(prev => ({ ...prev, media: "Only image or video files are accepted." }));
      return;
    }
    const url = URL.createObjectURL(file);
    setForm(prev => ({ ...prev, mediaFile: file, mediaPreview: url, mediaType: isVideo ? "video" : "image" }));
    setErrors(prev => ({ ...prev, media: "" }));
  }

  function addTag(raw: string) {
    const tag = raw.trim().replace(/^#/, "");
    if (!tag || form.tags.includes(tag) || form.tags.length >= MAX_TAGS) return;
    update("tags", [...form.tags, tag]);
    setTagInput("");
  }

  function removeTag(tag: string) {
    update("tags", form.tags.filter(t => t !== tag));
  }

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!form.title.trim()) next.title = "Give your act a title.";
    if (!form.category) next.category = "Pick an arena.";
    if (!form.description.trim()) next.description = "Tell people what they're watching.";
    if (!form.location.trim()) next.location = "Where was this recorded?";
    if (!form.mediaFile) next.media = "Attach a photo or video — this is the whole show.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  /* ---------- REAL BACKEND API SUBMIT ---------- */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    try {
      const token = localStorage.getItem("token"); // Auth Token එක ගනියි

      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("category", form.category);
      formData.append("location", form.location);
      if (form.mediaFile) {
        formData.append("media", form.mediaFile);
      }
      formData.append("tags", JSON.stringify(form.tags));

      const response = await fetch("http://localhost:8000/api/talents", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
      } else {
        if (data.errors) {
          const apiErrors: Record<string, string> = {};
          Object.keys(data.errors).forEach((key) => {
            apiErrors[key] = data.errors[key][0];
          });
          setErrors(apiErrors);
        } else {
          alert(data.message || "Failed to submit talent.");
        }
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Network error, please check your server connection.");
    } finally {
      setSubmitting(false);
    }
  }

  /* ---------- SUCCESS STATE ---------- */
  if (submitted) {
    return (
      <div className="bg-[#0B0B0D] text-[#F5F0E8] min-h-screen flex flex-col justify-between antialiased selection:bg-[#F0A500] selection:text-black">
        <HeaderNavigation />
        <div className="max-w-xl mx-auto px-5 sm:px-8 pt-32 sm:pt-40 pb-20 sm:pb-32 text-center flex-1 flex flex-col items-center justify-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#16171A] border border-zinc-800 flex items-center justify-center text-3xl sm:text-4xl mb-6 shadow-2xl">
            🎟️
          </div>
          <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight mb-3">Pass Issued</h1>
          <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed mb-8 max-w-md">
            Your act is in the queue for review. Once it clears, it'll go live on the bill for everyone to see.
          </p>
          <Link
            href="/talents"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-[#F0A500] hover:bg-[#d99500] text-black px-8 py-3.5 text-xs font-black uppercase tracking-widest transition-all duration-200 shadow-lg hover:shadow-[#F0A500]/20 active:scale-[0.98]"
          >
            Back to the Line-Up
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  /* ---------- FORM STATE ---------- */
  return (
    <div className="bg-[#0B0B0D] text-[#F5F0E8] min-h-screen flex flex-col justify-between antialiased selection:bg-[#F0A500] selection:text-black">
      <HeaderNavigation />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-zinc-900/80 bg-gradient-to-b from-zinc-950 via-[#0E0E11] to-[#0B0B0D]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-gradient-to-b from-[#F0A500]/5 to-transparent blur-3xl pointer-events-none" />
        
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 pt-24 sm:pt-32 pb-8 sm:pb-12 relative z-10">
        <ProfileNavHeader />
          <div
            className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase px-3 py-1 border mb-4 rounded-full backdrop-blur-md"
            style={{ color: CRIMSON, borderColor: `${CRIMSON}40`, backgroundColor: `${CRIMSON}0D` }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: CRIMSON }} />
            Backstage Entry
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase leading-[1.02] text-white mb-3">
            Drop Your <span className="text-[#F0A500] italic font-light font-serif lowercase">deck.</span>
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 font-light max-w-xl leading-relaxed">
            Fill in the details below exactly as you'd want them seen on your pass raw, unedited, yours.
          </p>
        </div>
      </section>

      {/* FORM */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-16 w-full flex-1">
        <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10">

          {/* MEDIA UPLOAD */}
          <div>
            <label className="block font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-zinc-400 mb-2.5">
              Media <span style={{ color: CRIMSON }}>*</span>
            </label>
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files?.[0]); }}
              onClick={() => fileInputRef.current?.click()}
              className="relative aspect-video w-full border-2 border-dashed cursor-pointer overflow-hidden rounded-lg flex items-center justify-center transition-all duration-300 group shadow-inner"
              style={{
                borderColor: dragOver ? accent : errors.media ? CRIMSON : "#27272A",
                backgroundColor: dragOver ? `${accent}0A` : "#111214"
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={e => handleFile(e.target.files?.[0])}
              />
              {form.mediaPreview ? (
                <div className="relative w-full h-full group">
                  {form.mediaType === "video" ? (
                    <video src={form.mediaPreview} className="w-full h-full object-cover" controls />
                  ) : (
                    <img src={form.mediaPreview} alt="Preview" className="w-full h-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <span className="text-xs font-mono uppercase tracking-widest text-white bg-black/80 px-3 py-1.5 rounded border border-white/20">
                      Click or Drag to Replace
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center px-4 py-8 group-hover:scale-[1.02] transition-transform">
                  <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-3 text-xl opacity-80 group-hover:border-zinc-700">
                    🎬
                  </div>
                  <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-zinc-400 group-hover:text-zinc-200 transition-colors">
                    Drag & drop, or click to choose
                  </p>
                  <p className="text-[10px] text-zinc-600 mt-1 font-mono">
                    Supports Photos & Videos
                  </p>
                </div>
              )}
            </div>
            {errors.media && <p className="mt-2 text-xs font-mono" style={{ color: CRIMSON }}>{errors.media}</p>}
          </div>

          {/* CATEGORY */}
          <div>
            <label className="block font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-zinc-400 mb-2.5">
              Arena <span style={{ color: CRIMSON }}>*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CATEGORIES.map(cat => {
                const isActive = form.category === cat;
                const catColor = CAT_COLOR[cat];
                return (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => update("category", cat)}
                    className="px-3 sm:px-4 py-2.5 sm:py-3 text-[10px] sm:text-[11px] font-black tracking-widest uppercase border rounded transition-all duration-200 active:scale-[0.97] text-center"
                    style={{
                      backgroundColor: isActive ? catColor : "#111214",
                      color: isActive ? "#0B0B0D" : "#A1A1AA",
                      borderColor: isActive ? catColor : "#27272A",
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            {errors.category && <p className="mt-2 text-xs font-mono" style={{ color: CRIMSON }}>{errors.category}</p>}
          </div>

          {/* TITLE */}
          <div>
            <label htmlFor="title" className="block font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-zinc-400 mb-2.5">
              Title <span style={{ color: CRIMSON }}>*</span>
            </label>
            <input
              id="title"
              type="text"
              value={form.title}
              onChange={e => update("title", e.target.value)}
              placeholder="e.g. Midnight Raaga"
              maxLength={80}
              className="w-full bg-[#111214] border text-[#F5F0E8] text-xs p-3.5 sm:p-4 rounded outline-none transition-all duration-200 placeholder:text-zinc-600"
              style={{ borderColor: errors.title ? CRIMSON : "#27272A" }}
              onFocus={e => (e.currentTarget.style.borderColor = accent)}
              onBlur={e => (e.currentTarget.style.borderColor = errors.title ? CRIMSON : "#27272A")}
            />
            <div className="flex justify-between items-center mt-1.5">
              {errors.title ? (
                <p className="text-xs font-mono" style={{ color: CRIMSON }}>{errors.title}</p>
              ) : <span />}
              <span className="text-[10px] font-mono text-zinc-600 ml-auto">{form.title.length}/80</span>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div>
            <label htmlFor="description" className="block font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-zinc-400 mb-2.5">
              Description <span style={{ color: CRIMSON }}>*</span>
            </label>
            <textarea
              id="description"
              value={form.description}
              onChange={e => update("description", e.target.value)}
              placeholder="What are we watching? Give it context — where it's from, how it was made, why it matters."
              rows={5}
              maxLength={400}
              className="w-full bg-[#111214] border text-[#F5F0E8] text-sm p-3.5 sm:p-4 rounded outline-none resize-none leading-relaxed transition-all duration-200 placeholder:text-zinc-600"
              style={{ borderColor: errors.description ? CRIMSON : "#27272A" }}
              onFocus={e => (e.currentTarget.style.borderColor = accent)}
              onBlur={e => (e.currentTarget.style.borderColor = errors.description ? CRIMSON : "#27272A")}
            />
            <div className="flex justify-between items-center mt-1.5">
              {errors.description ? (
                <p className="text-xs font-mono" style={{ color: CRIMSON }}>{errors.description}</p>
              ) : <span />}
              <span className="text-[10px] font-mono text-zinc-600 ml-auto">{form.description.length}/400</span>
            </div>
          </div>

          {/* LOCATION */}
          <div>
            <label htmlFor="location" className="block font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-zinc-400 mb-2.5">
              Location <span style={{ color: CRIMSON }}>*</span>
            </label>
            <input
              id="location"
              type="text"
              value={form.location}
              onChange={e => update("location", e.target.value)}
              placeholder="e.g. Colombo, LK"
              className="w-full bg-[#111214] border text-[#F5F0E8] text-sm p-3.5 sm:p-4 rounded outline-none transition-all duration-200 placeholder:text-zinc-600"
              style={{ borderColor: errors.location ? CRIMSON : "#27272A" }}
              onFocus={e => (e.currentTarget.style.borderColor = accent)}
              onBlur={e => (e.currentTarget.style.borderColor = errors.location ? CRIMSON : "#27272A")}
            />
            {errors.location && <p className="mt-1.5 text-xs font-mono" style={{ color: CRIMSON }}>{errors.location}</p>}
          </div>

          {/* TAGS */}
          <div>
            <label htmlFor="tags" className="block font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-zinc-400 mb-2.5">
              Tags <span className="text-zinc-500 normal-case tracking-normal">(optional, up to {MAX_TAGS})</span>
            </label>
            {form.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {form.tags.map(tag => (
                  <span
                    key={tag}
                    className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest px-3 py-1.5 rounded transition-all"
                    style={{ backgroundColor: `${accent}1A`, border: `1px solid ${accent}55`, color: accent }}
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:opacity-60 transition-opacity ml-1 font-bold text-xs"
                      aria-label={`Remove ${tag}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
            <input
              id="tags"
              type="text"
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(tagInput); }
              }}
              disabled={form.tags.length >= MAX_TAGS}
              placeholder={form.tags.length >= MAX_TAGS ? "Tag limit reached" : "Type a tag and hit Enter"}
              className="w-full bg-[#111214] border border-zinc-800 text-[#F5F0E8] text-sm p-3.5 sm:p-4 rounded outline-none focus:border-zinc-500 transition-colors disabled:opacity-40 placeholder:text-zinc-600"
            />
          </div>

          {/* SUBMIT BUTTONS */}
          <div className="pt-4 flex flex-col-reverse sm:flex-row items-center gap-4">
            <Link
              href="/talents"
              className="w-full sm:w-auto text-center px-6 py-3.5 text-xs font-mono uppercase tracking-widest text-zinc-500 hover:text-zinc-200 transition-colors border border-transparent hover:border-zinc-800 rounded"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-8 py-4 text-xs font-black uppercase tracking-widest transition-all duration-200 disabled:opacity-50 rounded shadow-lg active:scale-[0.98] sm:ml-auto"
              style={{ backgroundColor: accent, color: "#0B0B0D" }}
            >
              {submitting ? "Issuing Pass…" : "Submit Act"}
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}