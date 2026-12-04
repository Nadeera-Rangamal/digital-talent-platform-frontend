"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

// 🆕 Laravel storage eke base URL eka (API_BASE eken /api eka nathuwa)
const STORAGE_BASE = "http://localhost:8000/storage";

type CurrentUser = {
  name: string;
  role: string;
  profilePhoto: string | null; // 🆕 profile photo path eka
};

export default function HeaderNavigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 🆕 Logged in user ge data tikak track karanna state
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false); // 🆕 image load fail unoth track karanna
  const profileRef = useRef<HTMLDivElement>(null); // 🆕 outside click detect karanna
  const router = useRouter();

  // 🆕 Component mount unahama localStorage eken user data eka read karanawa
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedRole = localStorage.getItem("role");

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setCurrentUser({
          name: parsedUser.name,
          role: storedRole || "user",
          // 🆕 backend eken enna puluwan field name dekakma check karanawa
          profilePhoto: parsedUser.profile_photo || parsedUser.profile_photo_path || null,
        });
      } catch (e) {
        setCurrentUser(null);
      }
    }
  }, []);

  // 🆕 Dropdown eken pitata click kalahama eka auto close wenna
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 🆕 Logout function eka
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    setCurrentUser(null);
    setProfileMenuOpen(false);
    router.push("/login");
  };

  // 🆕 Name eken avatar ekata dennath aksharayak gannawa (e.g "Nimal" -> "N")
  const getInitial = (name: string) => {
    return name?.charAt(0)?.toUpperCase() || "?";
  };

  // 🆕 Profile photo eka full URL ekak widiyata build karanawa
  const avatarUrl = currentUser?.profilePhoto
    ? `${STORAGE_BASE}/${currentUser.profilePhoto}`
    : null;

  // 🆕 Reusable avatar component - photo thiyenawa nam ekak, nathnam initial letter
  const Avatar = ({ size }: { size: number }) => {
    if (avatarUrl && !avatarError) {
      return (
        <img
          src={avatarUrl}
          alt={currentUser?.name || "User"}
          onError={() => setAvatarError(true)}
          className="rounded-full object-cover ring-2 ring-neutral-800 shrink-0"
          style={{ width: size, height: size, minWidth: size, minHeight: size }}
        />
      );
    }
    return (
      <span
        className="shrink-0 rounded-full bg-gradient-to-br from-emerald-500 to-amber-400 flex items-center justify-center text-black text-xs font-bold font-mono ring-2 ring-neutral-800"
        style={{ width: size, height: size, minWidth: size, minHeight: size }}
      >
        {getInitial(currentUser?.name || "")}
      </span>
    );
  };

  return (
    
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-neutral-900 h-16 w-full text-white">
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        
        {/* Left Side: Logo + Desktop Links */}
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center gap-1.5 group tracking-tighter">
            <span className="font-serif italic font-bold text-lg text-white transition-colors group-hover:text-emerald-400">
              MasterClass
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 animate-pulse" />
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8 border-l border-neutral-800 pl-8">
            <a href="/about" className="text-[11px] uppercase tracking-widest text-neutral-400 hover:text-white transition-colors font-mono">
              About Us
            </a>
            <a href="/talent" className="text-[11px] uppercase tracking-widest text-neutral-400 hover:text-white transition-colors font-mono">
              Talents
            </a>
            <a href="/competition" className="text-[11px] uppercase tracking-widest text-neutral-400 hover:text-white transition-colors font-mono">
              Competition
            </a>
          </div>
        </div>

        {/* Right Side: Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          {currentUser ? (
            // 🆕 Login wela nam - username eka + avatar ekak, click karahama dropdown ekak
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center gap-3 group focus:outline-none pl-1 pr-3 py-1 rounded-full border border-transparent hover:border-neutral-800 hover:bg-neutral-900/60 transition-all"
              >
                <Avatar size={32} />
                <span className="text-[11px] uppercase tracking-widest text-neutral-300 group-hover:text-white transition-colors font-mono max-w-[110px] truncate">
                  {currentUser.name}
                </span>
                <svg
                  width="12"
                  height="12"
                  className={`w-3 h-3 text-neutral-500 shrink-0 transition-transform duration-200 ${profileMenuOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  style={{ minWidth: 12, minHeight: 12 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* 🆕 Dropdown menu eka */}
              <div
                className={`absolute right-0 top-full mt-2.5 w-52 bg-[#0D0D0D] border border-neutral-800 rounded-xl shadow-2xl shadow-black/60 py-1.5 z-50 origin-top-right transition-all duration-150 ${
                  profileMenuOpen
                    ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
                }`}
              >
                <div className="px-4 py-3 border-b border-neutral-900 flex items-center gap-3">
                  <Avatar size={32} />
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-white truncate">{currentUser.name}</p>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 mt-0.5">
                      {currentUser.role === "judge" ? "Judge" : "Member"}
                    </p>
                  </div>
                </div>
                <div className="py-1">
                  <a
                    href={currentUser.role === "judge" ? "/judges" : "/dashboard"}
                    className="block px-4 py-2.5 text-[11px] uppercase tracking-widest text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors font-mono"
                    onClick={() => setProfileMenuOpen(false)}
                  >
                    Dashboard
                  </a>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 text-[11px] uppercase tracking-widest text-rose-400 hover:text-rose-300 hover:bg-neutral-900 transition-colors font-mono"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            // Login wela naththam - dan thiyena widihatama Log In link eka
            <a href="/login" className="text-[11px] uppercase tracking-widest text-neutral-400 hover:text-white transition-colors font-mono">
              Log In
            </a>
          )}
          {/* <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold uppercase tracking-widest px-5 h-9 transition-colors font-mono rounded-xs">
            Sign Up
          </button> */}
        </div>

        {/* Mobile Menu Button (Custom SVG - No Lucide Errors) */}
        <button 
          className="lg:hidden text-neutral-400 hover:text-white p-2 focus:outline-none" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            // Close (X) Icon
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger Menu Icon
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-black border-t border-neutral-900 px-6 py-6 space-y-4 absolute left-0 right-0 top-16 shadow-2xl">
          <a href="/about" className="block text-xs uppercase tracking-widest text-neutral-400 hover:text-white font-mono py-2 border-b border-neutral-900" onClick={() => setMobileMenuOpen(false)}>
            About Us
          </a>
          <a href="/talent" className="block text-xs uppercase tracking-widest text-neutral-400 hover:text-white font-mono py-2 border-b border-neutral-900" onClick={() => setMobileMenuOpen(false)}>
            Talents
          </a>
          <a href="/competition" className="block text-xs uppercase tracking-widest text-neutral-400 hover:text-white font-mono py-2 border-b border-neutral-900" onClick={() => setMobileMenuOpen(false)}>
            Competition
          </a>
          <div className="pt-4 flex flex-col gap-3">
            {currentUser ? (
              // 🆕 Mobile eke logged in state eka - card ekak widihata group karala
              <div className="bg-neutral-950 border border-neutral-900 rounded-xl overflow-hidden">
                <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-900">
                  <Avatar size={36} />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-widest text-white font-mono truncate">
                      {currentUser.name}
                    </p>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 mt-0.5">
                      {currentUser.role === "judge" ? "Judge" : "Member"}
                    </p>
                  </div>
                </div>
                
                <a
                  href={currentUser.role === "judge" ? "/judges/dashboard" : "/dashboard"}
                  className="block text-center text-xs uppercase tracking-widest text-neutral-400 hover:text-white hover:bg-neutral-900 font-mono py-3 border-b border-neutral-900 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </a>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center text-xs uppercase tracking-widest text-rose-400 hover:text-rose-300 hover:bg-neutral-900 font-mono py-3 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <a href="/login" className="text-center text-xs uppercase tracking-widest text-neutral-400 hover:text-white font-mono py-2" onClick={() => setMobileMenuOpen(false)}>
                Log In
              </a>
            )}
            {/* <button className="w-full bg-emerald-600 text-white text-xs uppercase tracking-widest font-bold py-3 font-mono rounded-xs" onClick={() => setMobileMenuOpen(false)}>
              Sign Up
            </button> */}
          </div>
        </div>
      )}
    </nav>
  );
}