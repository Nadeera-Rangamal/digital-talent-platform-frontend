"use client";
import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

/**
 * ProfileNavHeader
 * -----------------
 * Dashboard eke thibba "TOP BANNER / PROFILE HEADER" kotasa
 * ehemama copy karala, "Dashboard" link ekakuth add karala
 * wena components ekak hadala thiyenne.
 *
 * Use karana widiya (ANY page ekaka):
 *
 *   import ProfileNavHeader from "@/components/layout/ProfileNavHeader";
 *
 *   export default function SomePage() {
 *     return (
 *       <div>
 *         <ProfileNavHeader />
 *         ...rest of your page
 *       </div>
 *     );
 *   }
 *
 * Meka self-contained ekak - eyaama /api/user call karala
 * user data ganna, token check karala login ekata redirect karana
 * logic ekath methanata dala thiyenne (dashboard ekema widiyata).
 */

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

export default function ProfileNavHeader() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [imageError, setImageError] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // 🆕 Current page eka anuwa active nav link eka check karanna
  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  const navLinkClass = (href: string) =>
    `flex-1 sm:flex-none text-center font-mono text-xs uppercase px-4 py-2.5 rounded-lg tracking-wider transition-all duration-200 ${
      isActive(href)
        ? "bg-[#F0A500] hover:bg-[#d49100] text-black font-black shadow-lg shadow-[#F0A500]/10"
        : "border border-zinc-800 hover:border-zinc-600 text-zinc-300 bg-zinc-950/50 hover:bg-zinc-900 font-normal"
    }`;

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

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const fetchUser = async () => {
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
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        const storedUserData = localStorage.getItem("user");
        if (storedUserData) setUser(JSON.parse(storedUserData));
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  const profileImageUrl = getProfileImageUrl(user);

  if (loading) {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-[#161616] to-[#0d0d0d] border border-zinc-800 rounded-2xl p-4 sm:p-6 md:p-8 animate-pulse h-[140px] sm:h-[160px]" />
    );
  }

  return (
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
          {/* 🆕 Current page ekata anuwa active state eka auto-highlight wenawa */}
          <Link href="/dashboard" className={navLinkClass("/dashboard")}>
            Dashboard
          </Link>
          <Link href="/profile" className={navLinkClass("/profile")}>
            Profile Details
          </Link>
          <Link href="/updatetalent" className={navLinkClass("/updatetalent")}>
            Talents
          </Link>
          <Link href="/competitions" className={navLinkClass("/competitions")}>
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
  );
}