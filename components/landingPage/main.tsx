"use client";

import { useState, useRef, useEffect, type SVGProps as ReactSVGProps } from "react";
import Link from 'next/link';
import Footer from "../layout/Footer";
import HeaderNavigation from "../layout/Navbar";  
import TalentChatbot from "@/components/chatbot/TalentChatbot";
type SVGProps = ReactSVGProps<SVGSVGElement>;

// ============================================================
// BRAND ICONS & VECTOR ASSETS
// ============================================================
const Menu = (props: SVGProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);
const X = (props: SVGProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
const Star = (props: SVGProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);
const ArrowRight = (props: SVGProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

// ============================================================
// DATA TYPES
// ============================================================
interface PublishedTalent {
  id: string;
  userName: string;
  userAvatar: string;
  category: string;
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  likes: number;
  views: number;
  location: string;
  uploadedAt: string;
}

const API_BASE = "http://localhost:8000/api"; // 🔧 talents page eke use karana ekම base URL eka

const PLATFORM_BENEFITS = [
  "Download and watch offline configuration setups",
  "Comprehensive structural workbooks for every curriculum",
  "Seamless screen casting across Desktop, Mobile, and Smart TV",
  "Fresh masterclasses deployed into the ecosystem every month"
];

// ============================================================
// HERO SECTION (UNINTERRUPTED AUTOMATED LOOP VIDEO BACKDROP)
// ============================================================
function CreativeHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Auto-play restriction intercepted, retrying with deep mute profile context: ", err);
      });
    }
  }, []);

  return (
    <section className="fixed inset-0 z-0 bg-black w-full h-screen overflow-hidden select-none pointer-events-none">
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60 scale-105 select-none pointer-events-none"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/50 to-emerald-950/40 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-stone-950/30 z-10"></div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center pointer-events-auto">
        <div className="max-w-xl space-y-6">
          <h1 className="text-5xl sm:text-7xl font-black font-sans text-white tracking-tight leading-[0.95]">
            TODAY’S THE DAY.
          </h1>
          <p className="text-sm uppercase tracking-widest text-white/80 font-light max-w-sm">
            Learn comprehensive digital paradigms and elite design criteria from the world's absolute best pioneers.
          </p>

          {/* <div className="space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row gap-2 max-w-md">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-neutral-900/90 border border-neutral-700 px-4 py-3 text-xs text-white uppercase tracking-widest focus:outline-none focus:border-white transition-colors flex-1"
              />
              <button className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest px-6 py-3 transition-colors">
                Sign Up
              </button>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-white/50 tracking-wider">
              <input type="checkbox" id="terms" defaultChecked className="accent-red-600" />
              <label htmlFor="terms">Keep me up to date on special class events and new releases.</label>
            </div>
          </div> */}

          {/* <p className="text-xs text-white/40 font-mono pt-4">
            LKR 1,295.83/month (Billed annually for uninterrupted access)
          </p> */}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SCROLLABLE LAYER SYSTEM (COVERS HERO SECTION GRAPHICS)
// ============================================================
export function MainScrollSystem() {
  // 🆕 Database eken pathala talent tikak witharak (latest 4 published)
  const [latestTalents, setLatestTalents] = useState<PublishedTalent[]>([]);
  const [loadingTalents, setLoadingTalents] = useState(true);

  useEffect(() => {
    const fetchLatestTalents = async () => {
      try {
        const res = await fetch(`${API_BASE}/talents/published`, {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Failed to load talents.");
        const data = await res.json();
        const list: PublishedTalent[] = Array.isArray(data) ? data : data.talents || [];
        setLatestTalents(list.slice(0, 4)); // 🆕 awasaneta add karapu 4 witharak
      } catch (err) {
        console.error("Failed to fetch published talents:", err);
      } finally {
        setLoadingTalents(false);
      }
    };

    fetchLatestTalents();
  }, []);

  return (
    <div className="relative z-20 mt-[100vh] shadow-[0_-30px_60px_rgba(0,0,0,1)]">

      {/* TALENT HUB INTRODUCTION SECTION */}
      <section id="talent-intro" className="bg-white text-black py-24 border-b border-neutral-200 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
            
            <div className="relative group order-2 md:order-1">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600/20 to-stone-200/50 rounded-lg blur opacity-60 group-hover:opacity-90 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative aspect-[4/5] sm:aspect-[16/10] md:aspect-[4/5] w-full bg-neutral-50 border border-neutral-200 overflow-hidden rounded-sm">
                  <img 
                    src="/main/1.webp" 
                    alt="Sri Lankan Talent Showcase" 
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 ease-out"
                    onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const parent = e.currentTarget.parentElement;
                        if(parent) {
                          const fallback = document.createElement('div');
                          fallback.className = "absolute inset-0 flex flex-col items-center justify-center text-neutral-400 font-mono text-[10px] tracking-widest p-4 text-center bg-neutral-50";
                          fallback.innerHTML = "📸 SPOTLIGHT IMAGE PLACEHOLDER<br><span class='text-neutral-500 mt-2'>[ Recommended Size: 800x1000px ]</span>";
                          parent.appendChild(fallback);
                        }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent opacity-40" />
              </div>
            </div>

            <div className="space-y-6 order-1 md:order-2">
              <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                  <span className="text-xs tracking-[0.3em] uppercase text-emerald-600 font-mono font-bold">The Ultimate Stage</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-sans tracking-tight uppercase leading-[1.05] text-stone-950">
                  UNLEASH YOUR TRUTH. <br />
                  SHOWCASE SRI LANKAN TALENT.
              </h2>
              
              <p className="text-sm text-stone-700 font-light leading-relaxed">
                  Discover the premier destination engineered to give undiscovered Sri Lankan creators an international stage. This ecosystem is structured to transform raw passion into celebrated, globally-recognized profiles.
              </p>

              <p className="text-sm text-stone-600 font-light leading-relaxed">
                  Whether your discipline is <strong>Dancing</strong>, <strong>Singing</strong>, or any high-end creative performance, you can securely upload your tracks, display your dynamic identity, and receive structured, constructive expert feedback to elevate your journey to the absolute next level.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-200 font-mono text-[11px] tracking-wider text-stone-600">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> DANCING & PERFORMANCE
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> VOCAL & MUSIC TRACKS
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> REAL-TIME FEEDBACK
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> EXPERT REVIEW CIRCLE
                  </div>
              </div>

              <div className="pt-4">
                  <button className="bg-stone-950 hover:bg-stone-900 text-white font-bold text-xs uppercase tracking-widest px-8 py-4 transition-colors rounded-sm shadow-md shadow-stone-950/10">
                    Share Your Talent Now
                  </button>
              </div>
            </div>

        </div>
      </section>
        
      {/* SECTION 01: PREMIUM DARK CATEGORIES BLOCK — now driven by real published talents */}
      <section id="classes" className="bg-black text-white py-24 border-b border-neutral-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-2 mb-16">
  <p className="text-xs tracking-[0.3em] uppercase text-white/40 font-mono">Handpicked Submissions</p>
  <h2 className="text-2xl sm:text-3xl font-light tracking-wide uppercase">Latest Talents From The Community</h2>
</div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loadingTalents ? (
              // 🆕 Loading skeleton - 4 placeholder cards load wenakan
              Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-neutral-950 border border-neutral-800/60 aspect-[3/4] animate-pulse"
                />
              ))
            ) : latestTalents.length === 0 ? (
              // 🆕 Published talents nathnam penna message eka
              <div className="col-span-full text-center py-12 text-neutral-500 font-mono text-xs uppercase tracking-widest">
                No published talents yet. Check back soon.
              </div>
            ) : (
              latestTalents.map((t, index) => (
                <div
                  key={t.id}
                  className="group relative bg-neutral-950 border border-neutral-800/60 hover:border-neutral-700 transition-all duration-300 flex flex-col justify-between aspect-[3/4] overflow-hidden"
                >
                  {/* 🆕 Media eka background widihata penna (video nam autoplay muted loop) */}
                  <div className="absolute inset-0">
                    {t.mediaType === "video" ? (
                      <video
                        src={t.mediaUrl}
                        muted
                        loop
                        playsInline
                        autoPlay
                        className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-300"
                      />
                    ) : (
                      <img
                        src={t.mediaUrl}
                        alt={t.title}
                        className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-300"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
                  </div>

                  <div className="relative flex justify-between items-start p-6">
                    <span className="font-mono text-xs text-neutral-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 bg-neutral-900/80 border border-neutral-800 text-neutral-300">
                      New
                    </span>
                  </div>

                  <div className="relative my-auto py-8 text-center">
                    <div className="w-16 h-16 rounded-full border border-neutral-800 bg-black/60 mx-auto flex items-center justify-center text-white/80 group-hover:text-white group-hover:border-neutral-500 transition-colors">
                      <Star className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="relative space-y-2 p-6">
                    <p className="text-[10px] tracking-widest text-red-500 font-mono uppercase">
                      {t.category}
                    </p>
                    <h3 className="text-lg font-bold uppercase tracking-tight text-white truncate">
                      {t.title}
                    </h3>
                    <p className="text-xs text-white/60 border-t border-neutral-900 pt-2 font-light truncate">
                      {t.userName}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* SECTION 02: RESPONSIVE GLOBAL & LOCAL ICONS */}
      <section id="icons-spotlight" className="relative py-20 md:py-28 border-b border-neutral-200 overflow-hidden bg-neutral-50">
        <div className="absolute inset-0 z-0 pointer-events-none">
            <img 
              src="/main/t1.webp" 
              alt="Spotlight Background Texture"
              className="w-full h-full object-cover opacity-10 mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/65 to-white/70" />
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 md:w-96 h-72 md:h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="max-w-3xl mb-12 md:mb-16 space-y-3">
              <span className="text-xs tracking-[0.3em] uppercase text-emerald-600 font-mono font-bold block">Inspiration & Excellence</span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-light tracking-tight uppercase text-neutral-900 leading-tight">
                  From Local Roots to <span className="font-serif italic font-bold text-emerald-700 block sm:inline">Global Stages</span>.
              </h2>
              <div className="h-0.5 w-16 bg-neutral-900 mt-4" />
              <p className="text-xs sm:text-sm text-neutral-600 font-light max-w-xl pt-2 leading-relaxed">
                  Every global icon started with a single raw performance. Witness the journey of creators who shattered boundaries, and get ready to ignite your own potential.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <div className="lg:col-span-4 bg-white/70 backdrop-blur-md border border-neutral-200 p-6 sm:p-8 flex flex-col justify-between rounded-sm shadow-sm">
                  <div className="space-y-4 sm:space-y-6">
                    <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">The Core Mission</div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-900 uppercase">
                        Your Talent Deserves Beyond Borders.
                    </h3>
                    <p className="text-xs text-neutral-600 font-light leading-relaxed">
                        We don't just host content; we build standard trajectories. Our ecosystem bridges the gap between local talent clusters in Sri Lanka and elite industry reviewers worldwide.
                    </p>
                  </div>

                  <div className="pt-6 sm:pt-8 mt-6 lg:mt-0 border-t border-neutral-200 space-y-1">
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl sm:text-3xl font-mono font-light text-emerald-600">1,500+</span>
                        <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400">Tracks Reviewed</span>
                    </div>
                    <p className="text-[10px] text-neutral-500 font-light">Direct expert evaluation metrics active this month.</p>
                  </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="group bg-neutral-950 text-white p-6 sm:p-8 flex flex-col justify-between min-h-[260px] sm:aspect-[4/3] rounded-sm relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-emerald-950/5 border border-neutral-900">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors" />
                    
                    <div className="flex justify-between items-start relative z-10">
                        <span className="text-[9px] font-mono tracking-widest text-emerald-400 bg-emerald-950/80 px-2.5 py-1 border border-emerald-900/50 uppercase">Local Hero</span>
                        <span className="font-mono text-[10px] text-neutral-600 group-hover:text-neutral-400 transition-colors">01 / STORY</span>
                    </div>

                    <div className="space-y-2 relative z-10 mt-8 sm:mt-12">
                        <h4 className="text-base sm:text-lg font-bold uppercase tracking-tight">The Traditional Maverick</h4>
                        <p className="text-xs text-neutral-400 font-light leading-relaxed">
                        A local dancer from Mahanuwara combined traditional low-country rhythms with modern cinematic movements, capturing an audience of 2 Million global viewers right through this pipeline.
                        </p>
                    </div>

                    <Link 
                        href="/read" 
                        className="pt-4 mt-4 border-t border-neutral-900 flex justify-between items-center text-[10px] font-mono tracking-widest text-neutral-500 group-hover:text-white transition-colors cursor-pointer w-full block"
                    >
                        <span>READ CONTEXT</span>
                        <span>→</span>
                    </Link>
                  </div>

                  <div className="group bg-white/90 backdrop-blur-md text-black p-6 sm:p-8 flex flex-col justify-between min-h-[260px] sm:aspect-[4/3] rounded-sm border border-neutral-200 transition-all duration-300 hover:border-neutral-400 shadow-sm">
                    <div className="flex justify-between items-start">
                        <span className="text-[9px] font-mono tracking-widest text-neutral-500 bg-neutral-200/60 px-2.5 py-1 uppercase">Global Icon</span>
                        <span className="font-mono text-[10px] text-neutral-400 group-hover:text-neutral-500 transition-colors">02 / STORY</span>
                    </div>

                    <div className="space-y-2 mt-8 sm:mt-12">
                        <h4 className="text-base sm:text-lg font-bold uppercase tracking-tight text-neutral-900">The Bedroom Producer</h4>
                        <p className="text-xs text-neutral-600 font-light leading-relaxed">
                        Started by uploading raw vocal tracks on local forums. Today, they compose premium background scores for international streaming syndicates. Consistency beats permission.
                        </p>
                    </div>

                    <Link 
                        href="/explore" 
                        className="pt-4 mt-4 border-t border-neutral-200 flex justify-between items-center text-[10px] font-mono tracking-widest text-neutral-400 group-hover:text-black transition-colors cursor-pointer"
                    >
                        <span>EXPLORE PATHWAY</span>
                        <span>→</span>
                    </Link>
                  </div>
              </div>
            </div>

            <div className="mt-8 md:mt-12 p-6 sm:p-8 bg-stone-950 text-white rounded-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-stone-900">
              <div className="space-y-1">
                  <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">Your Turn is Now</div>
                  <p className="text-sm sm:text-base font-light text-stone-200 leading-relaxed">
                  "Greatness is not inherited. It is practiced, uploaded, and refined."
                  </p>
              </div>
              <a 
                  href="#talent-intro" 
                  className="text-xs font-bold uppercase tracking-widest border-b-2 border-emerald-500 pb-1 text-white hover:text-emerald-400 transition-colors shrink-0 self-start md:self-auto"
              >
                  Submit Your Audition Track
              </a>
            </div>
        </div>
      </section>

      {/* SECTION 03: METRICS PROFILE BLOCKS */}
      <section id="pricing" className="bg-neutral-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 border-t border-b border-neutral-800 divide-y md:divide-y-0 md:divide-x divide-neutral-800 py-12 mb-16">
            <div className="p-6 text-center space-y-2">
              <div className="text-3xl font-light font-mono text-white">100+ Classes</div>
              <div className="text-[10px] tracking-widest text-neutral-500 uppercase">From the world's best instructors</div>
            </div>
            <div className="p-6 text-center space-y-2">
              <div className="text-3xl font-light font-mono text-white">20 Lessons</div>
              <div className="text-[10px] tracking-widest text-neutral-500 uppercase">Average payload structured per class</div>
            </div>
            <div className="p-6 text-center space-y-2">
              <div className="text-3xl font-light font-mono text-white">10 Minutes</div>
              <div className="text-[10px] tracking-widest text-neutral-500 uppercase">Average calculated per crisp lesson</div>
            </div>
          </div>

          <div className="max-w-md mx-auto text-center space-y-6">
            <h3 className="text-xl uppercase tracking-wider font-light">Ready to unlock absolute access?</h3>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Elevate your academic deployment metrics and master clean interfaces today. Cancel your subscription framework anytime.
            </p>
            <button className="w-full bg-white text-black hover:bg-neutral-200 text-xs font-bold uppercase tracking-widest py-4 transition-colors flex items-center justify-center gap-2">
              Get Started Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <TalentChatbot />
    </div>
  );
}

// ============================================================
// CORE ROUTER WRAPPER INTERFACE
// ============================================================
export default function LandingPage() {
  return (
    <main className="min-h-screen bg-black antialiased selection:bg-red-600 selection:text-white overflow-x-hidden">
      <HeaderNavigation />
      <CreativeHero />
      <MainScrollSystem />
    </main>
  );
}