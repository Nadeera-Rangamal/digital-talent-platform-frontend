"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    streetAddress: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
    addressLine2: "",
  });
  
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  
  const [notification, setNotification] = useState<{
    show: boolean;
    message: string;
    type: "success" | "error";
  }>({
    show: false,
    message: "",
    type: "success",
  });

  
  const showNotification = (message: string, type: "success" | "error") => {
    setNotification({ show: true, message, type });
    
    setTimeout(() => {
      setNotification((prev) => ({ ...prev, show: false }));
    }, 12000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      showNotification("Passwords do not match! Core synchronization failed.", "error");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        
        showNotification(data.message || "Identity initialized successfully!", "success");
        
        
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          streetAddress: "",
          city: "",
          state: "",
          postalCode: "",
          country: "",
          addressLine2: "",
        });
        setAgreeTerms(false);
      } else {
        
        if (data.errors) {
          const errorMessages = Object.values(data.errors).flat().join(" | ");
          showNotification(errorMessages, "error");
        } else {
          showNotification(data.message || "Protocol execution halted.", "error");
        }
      }
    } catch (error) {
      console.error("Error connecting to server:", error);
      showNotification("Server connection refused. Check database connection.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#16191D] text-[#F5F0E8] min-h-screen font-sans selection:bg-emerald-500 selection:text-black antialiased flex flex-col justify-between relative overflow-x-hidden">
      
      {/* 🆕 CREATIVE ALERT TOAST CONTAINER */}
      {notification.show && (
        <div className="fixed top-6 right-6 z-50 max-w-sm w-full mx-4 sm:mx-0 animate-bounce-short">
          <div 
            className={`p-4 rounded-lg border backdrop-blur-md shadow-2xl flex items-start gap-3 transition-all duration-300 ${
              notification.type === "success" 
                ? "bg-[#1C2024]/95 border-emerald-500/40 text-[#F5F0E8] shadow-emerald-900/20" 
                : "bg-[#1C2024]/95 border-rose-500/40 text-[#F5F0E8] shadow-rose-900/20"
            }`}
          >
            {/* Type එක අනුව මාරු වෙන icon එක */}
            <div className={`p-2 rounded-lg ${notification.type === "success" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>
              {notification.type === "success" ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              )}
            </div>
            
            {/* Message එක සහ Title එක */}
            <div className="space-y-1 flex-1">
              <h4 className="font-mono text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                {notification.type === "success" ? "System Protocol Success" : "Security Handshake Failure"}
              </h4>
              <p className="text-xs font-mono font-light leading-relaxed">
                {notification.message}
              </p>
            </div>

            {/* Close Button */}
            <button 
              onClick={() => setNotification((prev) => ({ ...prev, show: false }))}
              className="text-zinc-500 hover:text-white transition-colors ml-auto self-start"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* GLOBAL NAVBAR PLACEHOLDER */}

      {/* MAIN SPLIT SECTION */}
      <main className="flex-1 flex flex-col lg:flex-row pt-20 pb-0 overflow-hidden min-h-[calc(100vh-80px)]">

        {/* 1. LEFT SIDE: IMMERSIVE IMAGE DISPLAY */}
        <div className="w-full lg:w-[55%] min-h-[300px] lg:min-h-full relative border-b lg:border-b-0 lg:border-r border-zinc-800/60 bg-[#1A1D21]">
          <img
            src="/main/reeg.webp"
            alt="Premium Showcase Backdrop"
            className="w-full h-full object-cover object-center filter grayscale-[45%] sepia-[.12] saturate-125 contrast-110 brightness-90 transition-transform duration-1000 hover:scale-105 absolute inset-0"
          />

          {/* Luxury Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-[#16191D] via-transparent to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16191D]/70 via-transparent to-transparent" />

          {/* Creative Multi-Hue Ambient Glow */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/5 w-80 h-80 bg-amber-400/10 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute top-2/3 left-1/2 w-72 h-72 bg-violet-500/10 rounded-full blur-[110px] pointer-events-none" />
        </div>

        {/* 2. RIGHT SIDE: FORM CONTENT CONTAINER */}
        <div className="w-full lg:w-[45%] flex items-center justify-center p-8 sm:p-12 relative z-10 bg-[#16191D]">

          {/* Subtle Grid backdrop overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E2226_1px,transparent_1px),linear-gradient(to_bottom,#1E2226_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

          {/* Warm accent glow behind the form for a less flat, more creative feel */}
          <div className="absolute -top-10 right-0 w-72 h-72 bg-amber-400/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 -left-10 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="w-full max-w-md relative z-10 space-y-6">

            {/* Header Typography */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
                Claim An <span className="font-serif italic font-light bg-gradient-to-r from-emerald-400 to-amber-300 bg-clip-text text-transparent lowercase">identity.</span>
              </h1>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Establish your digital node, secure your intellectual assets, and deploy your presence globally.
              </p>
            </div>

            {/* Form Implementation */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Full Name Input */}
              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#1C2024] border border-zinc-800/70 text-white font-mono text-sm p-4 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-600 rounded-lg"
                />
              </div>

              {/* Email Field Input */}
              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#1C2024] border border-zinc-800/70 text-white font-mono text-sm p-4 pr-10 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-600 rounded-lg"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-300/70 text-sm font-mono">@</span>
                </div>
              </div>

              {/* Password Field Input */}
              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  Create Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-[#1C2024] border border-zinc-800/70 text-white font-mono text-sm p-4 pr-12 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-600 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-emerald-400 transition-colors focus:outline-none"
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password Field Input */}
              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full bg-[#1C2024] border border-zinc-800/70 text-white font-mono text-sm p-4 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-600 rounded-lg"
                />
              </div>

              {/* Address Section Divider */}
              <div className="flex items-center gap-3 !mt-6">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-700/60 to-transparent" />
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-amber-300/60">
                  Delivery Address
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-700/60 to-transparent" />
              </div>

              {/* Street Address */}
              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="123 Main Street, Apt 4B"
                  value={formData.streetAddress}
                  onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                  className="w-full bg-[#1C2024] border border-zinc-800/70 text-white font-mono text-sm p-4 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-600 rounded-lg"
                />
              </div>

              {/* City + State Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Colombo"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-[#1C2024] border border-zinc-800/70 text-white font-mono text-sm p-4 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-600 rounded-lg"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    State / Province
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Western"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-[#1C2024] border border-zinc-800/70 text-white font-mono text-sm p-4 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-600 rounded-lg"
                  />
                </div>
              </div>

              {/* Postal Code + Country Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="00100"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className="w-full bg-[#1C2024] border border-zinc-800/70 text-white font-mono text-sm p-4 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-600 rounded-lg"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    Country
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Sri Lanka"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full bg-[#1C2024] border border-zinc-800/70 text-white font-mono text-sm p-4 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-600 rounded-lg"
                  />
                </div>
              </div>

              {/* Address Line 2 (Optional) */}
              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  Address Line 2{" "}
                  <span className="text-zinc-600 normal-case tracking-normal">(optional)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="Landmark, building name, floor..."
                  value={formData.addressLine2}
                  onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })}
                  className="w-full bg-[#1C2024] border border-zinc-800/70 text-white font-mono text-sm p-4 outline-none transition-colors focus:border-emerald-500 placeholder:text-zinc-600 rounded-lg resize-none"
                />
              </div>

              {/* Terms and Conditions Checkbox */}
              <div className="flex items-center py-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-4 h-4 bg-[#1C2024] border border-zinc-700 rounded-sm flex items-center justify-center peer-checked:border-emerald-500 peer-checked:bg-emerald-500/10 transition-colors">
                    <div className="w-1.5 h-1.5 bg-emerald-400 opacity-0 peer-checked:opacity-100 transition-opacity rounded-full" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
                    I accept network terms & protocols
                  </span>
                </label>
              </div>

              {/* Register Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full text-white font-mono text-sm uppercase tracking-widest font-bold py-4 border transition-all duration-300 active:scale-[0.99] hover:-translate-y-0.5 shadow-lg rounded-lg ${
                  loading 
                    ? "bg-emerald-800 border-emerald-700 cursor-not-allowed opacity-70 shadow-none" 
                    : "bg-gradient-to-r from-emerald-600 to-emerald-500 border-emerald-400/50 shadow-emerald-900/40 hover:shadow-xl hover:shadow-amber-900/30 hover:from-emerald-500 hover:to-amber-500 hover:border-amber-300/50"
                }`}
              >
                {loading ? "Initializing..." : "Initialize Registration "}
              </button>

            </form>

            {/* Footer Navigation within Card */}
            <div className="pt-6 border-t border-zinc-800/60 flex items-center justify-between">
              <span className="text-xs text-zinc-500 font-light">Already have an identity?</span>
              <Link
                href="/login"
                className="text-xs font-bold text-white uppercase tracking-wider hover:text-amber-300 transition-colors"
              >
                Sign In Instead
              </Link>
            </div>

          </div>
        </div>

      </main>

      {/* GLOBAL FOOTER PLACEHOLDER */}

    </div>
  );
}