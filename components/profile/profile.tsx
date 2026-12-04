"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import HeaderNavigation from "../layout/Navbar";
import Footer from "../layout/Footer";
import ProfileNavHeader from "@/components/layout/ProfileNavHeader";

interface UserProfile {
  name: string;
  email: string;
  street_address?: string;
  city?: string;
  state?: string;
  country?: string;
  postal_code?: string;
  profile_photo_url?: string;
}

export default function ProfilePage() {
  const [formData, setFormData] = useState<UserProfile>({
    name: "",
    email: "",
    street_address: "",
    city: "",
    state: "",
    country: "",
    postal_code: "",
    profile_photo_url: "",
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUserData = localStorage.getItem("user");

    if (!token || !storedUserData) {
      router.push("/login");
    } else {
      const parsedUser = JSON.parse(storedUserData);
      setFormData({
        name: parsedUser.name || "",
        email: parsedUser.email || "",
        street_address: parsedUser.street_address || "",
        city: parsedUser.city || "",
        state: parsedUser.state || "",
        country: parsedUser.country || "",
        postal_code: parsedUser.postal_code || "",
        profile_photo_url: parsedUser.profile_photo_url || "",
      });
      
      if (parsedUser.profile_photo_url) {
        setImagePreview(parsedUser.profile_photo_url);
      }
    }
    setLoading(false);
  }, [router]);

  // Auto-dismiss the toast notification
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 4500);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    const token = localStorage.getItem("token");

    const bodyFormData = new FormData();
    bodyFormData.append("name", formData.name);
    bodyFormData.append("street_address", formData.street_address || "");
    bodyFormData.append("city", formData.city || "");
    bodyFormData.append("state", formData.state || "");
    bodyFormData.append("country", formData.country || "");
    bodyFormData.append("postal_code", formData.postal_code || "");

    // Image Uploading Check
    if (selectedFile) {
      bodyFormData.append("profile_photo", selectedFile);
    }

    try {
      const response = await fetch("http://localhost:8000/api/profile/update", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          // Note: Content-Type header eka තියන්න එපා, FormData එකෙන් auto boundary set වෙනවා.
        },
        body: bodyFormData,
      });

      const data = await response.json();

      if (response.ok) {
        // Updated User Data එක LocalStorage හි Save කිරීම
        localStorage.setItem("user", JSON.stringify(data.user));
        
        if (data.user.profile_photo_url) {
          setImagePreview(data.user.profile_photo_url);
        }

        setMessage({ type: "success", text: "SYSTEM PROFILE & AVATAR SYNCED SUCCESSFULLY!" });
      } else {
        setMessage({ type: "error", text: data.message || "FAILED TO SYNC PROFILE DATA." });
      }
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "SERVER HANDSHAKE ERROR." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-[#0D0D0D] text-[#F0A500] min-h-screen flex items-center justify-center font-mono text-xs tracking-widest uppercase">
        LOADING SYSTEM PROFILE...
      </div>
    );
  }

  return (
    <div className="bg-[#0D0D0D] text-[#F5F0E8] min-h-screen antialiased selection:bg-[#F0A500] selection:text-black relative">
      <HeaderNavigation />

      {/* FLOATING TOP-RIGHT POPUP ALERT NOTIFICATION */}
      {message && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 max-w-sm w-full animate-toast-slide">
          <div
            className={`relative overflow-hidden rounded-md bg-[#121212]/95 backdrop-blur-md border shadow-2xl ${
              message.type === "success"
                ? "border-emerald-500/60 shadow-emerald-950/40"
                : "border-red-500/60 shadow-red-950/40"
            }`}
          >
            {/* Left Glow Bar */}
            <div
              className={`absolute inset-y-0 left-0 w-1.5 ${
                message.type === "success" ? "bg-emerald-400" : "bg-red-400"
              }`}
              style={{
                boxShadow: message.type === "success" ? "0 0 12px #34d399" : "0 0 12px #f87171",
              }}
            />

            <div className="flex items-start gap-3 p-4 pl-5">
              {/* Icon */}
              <div
                className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border ${
                  message.type === "success"
                    ? "border-emerald-400/50 bg-emerald-500/10 text-emerald-400"
                    : "border-red-400/50 bg-red-500/10 text-red-400"
                }`}
              >
                {message.type === "success" ? (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p
                  className={`font-mono text-[10px] uppercase tracking-widest font-bold ${
                    message.type === "success" ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {message.type === "success" ? "[SYSTEM NOTIFICATION]" : "[SYSTEM ERROR]"}
                </p>
                <p className="font-mono text-xs text-zinc-200 uppercase tracking-wide mt-0.5 leading-relaxed font-semibold">
                  {message.text}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMessage(null)}
                className="shrink-0 text-zinc-500 hover:text-white transition-colors p-1"
                aria-label="Dismiss"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Progress Bar Animation */}
            <div className="h-[3px] w-full bg-zinc-800">
              <div
                className={`h-full ${
                  message.type === "success" ? "bg-emerald-400" : "bg-red-400"
                } animate-alert-progress`}
              />
            </div>
          </div>
        </div>
      )}

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-20 space-y-8">
        <ProfileNavHeader />
        {/* TOP NAVIGATION & HEADER */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#F0A500] animate-pulse" />
              <span className="font-mono text-[10px] text-[#F0A500] uppercase tracking-widest">
                PROFILE PROTOCOL EDIT
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
              Identity & Physical Coordinates
            </h1>
          </div>

          <Link
            href="/dashboard"
            className="text-xs font-mono text-zinc-400 hover:text-[#F0A500] transition-colors"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* EDIT FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* SECTION 0: PROFILE PHOTO UPLOAD */}
          <div className="bg-[#111] border border-zinc-800 p-5 sm:p-6 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#F0A500] font-bold border-b border-zinc-800 pb-2">
              00. Visual Identity (Avatar)
            </h2>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div
                className="relative border border-zinc-700 bg-zinc-900 overflow-hidden flex items-center justify-center shrink-0 ring-1 ring-[#F0A500]/20"
                style={{
                  width: "96px",
                  height: "96px",
                  borderRadius: "9999px",
                }}
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile Avatar"
                    draggable={false}
                    onError={() => setImagePreview(null)}
                    className="w-full h-full object-cover object-center select-none"
                  />
                ) : (
                  <span className="font-mono text-2xl font-bold text-zinc-600">
                    {formData.name ? formData.name[0].toUpperCase() : "U"}
                  </span>
                )}
              </div>

              <div className="space-y-2 text-center sm:text-left">
                <label className="inline-block bg-zinc-800 hover:bg-zinc-700 text-white font-mono text-xs uppercase px-4 py-2 cursor-pointer border border-zinc-700 transition-colors">
                  Upload New Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
                <p className="font-mono text-[10px] text-zinc-500 uppercase">
                  Allowed formats: JPG, PNG, WEBP. Max size: 2MB.
                </p>
              </div>
            </div>
          </div>

          {/* SECTION 1: IDENTITY PARAMETERS */}
          <div className="bg-[#111] border border-zinc-800 p-5 sm:p-6 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#F0A500] font-bold border-b border-zinc-800 pb-2">
              01. Identity Parameters
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                  Full Identity Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0D0D0D] border border-zinc-800 focus:border-[#F0A500] text-white px-3 py-2.5 font-mono text-xs focus:outline-none transition-colors"
                  placeholder="e.g. Asel Perera"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">
                  Network Mailbox (Read Only)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  disabled
                  className="w-full bg-zinc-900 border border-zinc-800/60 text-zinc-500 px-3 py-2.5 font-mono text-xs cursor-not-allowed focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: PHYSICAL COORDINATES */}
          <div className="bg-[#111] border border-zinc-800 p-5 sm:p-6 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#F0A500] font-bold border-b border-zinc-800 pb-2">
              02. Registered Physical Coordinates
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                  Street Interface Address
                </label>
                <input
                  type="text"
                  name="street_address"
                  value={formData.street_address}
                  onChange={handleChange}
                  className="w-full bg-[#0D0D0D] border border-zinc-800 focus:border-[#F0A500] text-white px-3 py-2.5 font-mono text-xs focus:outline-none transition-colors"
                  placeholder="e.g. 123 Main Street, Suite 4"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                  City Node
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full bg-[#0D0D0D] border border-zinc-800 focus:border-[#F0A500] text-white px-3 py-2.5 font-mono text-xs focus:outline-none transition-colors"
                  placeholder="e.g. Colombo"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                  State / Protocol Zone
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full bg-[#0D0D0D] border border-zinc-800 focus:border-[#F0A500] text-white px-3 py-2.5 font-mono text-xs focus:outline-none transition-colors"
                  placeholder="e.g. Western Province"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                  Global Registry (Country)
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full bg-[#0D0D0D] border border-zinc-800 focus:border-[#F0A500] text-white px-3 py-2.5 font-mono text-xs focus:outline-none transition-colors"
                  placeholder="e.g. Sri Lanka"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                  Postal Code / Zip
                </label>
                <input
                  type="text"
                  name="postal_code"
                  value={formData.postal_code}
                  onChange={handleChange}
                  className="w-full bg-[#0D0D0D] border border-zinc-800 focus:border-[#F0A500] text-white px-3 py-2.5 font-mono text-xs focus:outline-none transition-colors"
                  placeholder="e.g. 00100"
                />
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto text-center border border-zinc-800 hover:border-zinc-600 text-zinc-400 font-mono text-xs uppercase px-6 py-3 transition-colors bg-zinc-950/50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto bg-[#F0A500] hover:bg-[#d49100] text-black font-mono text-xs font-black uppercase px-8 py-3 tracking-wider transition-all duration-200 disabled:opacity-50"
            >
              {saving ? "SYNCING..." : "SAVE PROFILE DATA"}
            </button>
          </div>

        </form>
      </main>

      <Footer />

      <style jsx global>{`
        @keyframes toast-slide {
          0% {
            opacity: 0;
            transform: translateX(30px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes alert-progress {
          0% {
            width: 100%;
          }
          100% {
            width: 0%;
          }
        }
        .animate-toast-slide {
          animation: toast-slide 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-alert-progress {
          animation: alert-progress 4.5s linear forwards;
        }
      `}</style>
    </div>
  );
}