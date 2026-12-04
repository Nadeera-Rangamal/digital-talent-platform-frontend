"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Footer from "../layout/Footer";
import HeaderNavigation from "../layout/Navbar";
import TalentChatbot from "@/components/chatbot/TalentChatbot";

/* ── design tokens ──────────────────────────────────────
   charcoal  #0D0D0D   off-white  #F5F0E8
   amber     #F0A500   rose       #E8607A
   slate     #8B9AAB   mid-dark   #1A1A1A
─────────────────────────────────────────────────────── */

const PILLARS = [
  {
    icon: "🎤",
    cat: "Music & Voice",
    desc: "Singers, beatmakers, session vocalists, and audio producers who command a room with sound alone.",
  },
  {
    icon: "💃",
    cat: "Dance & Movement",
    desc: "Choreographers, street dancers, contemporary performers — every style, every stage.",
  },
  {
    icon: "🎭",
    cat: "Acting & Drama",
    desc: "Screen actors, theatre performers, and spoken-word artists turning script into sensation.",
  },
  {
    icon: "🎨",
    cat: "Visual & Creative Arts",
    desc: "Illustrators, photographers, and visual storytellers building worlds frame by frame.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Build Your Profile",
    body: "Upload your reel, set your categories, and let your work speak. No lengthy forms.",
  },
  {
    n: "02",
    title: "Get Discovered",
    body: "Our curation engine surfaces your talent to scouts, labels, and casting agencies globally.",
  },
  {
    n: "03",
    title: "Go Global",
    body: "Cross international borders with distribution, licensing, and syndication support built in.",
  },
];

const VALS = [
  {
    label: "Radical Authenticity",
    body: "We don't sand down your edges to fit a mould. Raw, real, unfiltered talent is what the world is starving for.",
  },
  {
    label: "Data With Soul",
    body: "Every recommendation, every match is backed by real trajectory data — not guesswork dressed as algorithm.",
  },
  {
    label: "Creator Sovereignty",
    body: "You own your IP, your audience, and your future. We're the infrastructure; you're the institution.",
  },
];

export default function AboutPage() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  /* subtle parallax glow on mouse move in hero */
  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;
    const section = el.closest("section");
    if (!section) return;
    const handle = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.background = `radial-gradient(ellipse 55% 55% at ${x}% ${y}%, rgba(240,165,0,0.13) 0%, transparent 70%)`;
    };
    section.addEventListener("mousemove", handle);
    return () => section.removeEventListener("mousemove", handle);
  }, []);

  return (
    <div
      style={{ fontFamily: "'Inter', sans-serif", background: "#0D0D0D", color: "#F5F0E8", minHeight: "100vh" }}
    >
      <HeaderNavigation />

      {/* ══════════════════════════════════════════════════
          HERO  —  spotlight stage
      ══════════════════════════════════════════════════ */}
      <section
        style={{ position: "relative", overflow: "hidden", minHeight: "100svh", display: "flex", alignItems: "center" }}
      >
        {/* static dark bg with Background Image */}
        <div 
          style={{ 
            position: "absolute", 
            inset: 0, 
            backgroundImage: "linear-gradient(rgba(8, 8, 8, 0.85), rgba(8, 8, 8, 0.85)), url('/about/3.webp')", 
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }} 
        />

        {/* spotlight glow — animated via JS */}
        <div
          ref={spotlightRef}
          style={{
            position: "absolute", inset: 0, zIndex: 1, transition: "background 0.4s ease",
            background: "radial-gradient(ellipse 55% 55% at 40% 52%, rgba(240,165,0,0.10) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* horizontal scan line texture */}
        <div
          style={{
            position: "absolute", inset: 0, zIndex: 1, opacity: 0.035, pointerEvents: "none",
            backgroundImage: "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 4px)",
          }}
        />

        {/* content */}
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", padding: "120px 24px 80px", width: "100%" }}>

          <h1 style={{
            fontSize: "clamp(3rem, 9vw, 8rem)", fontWeight: 900, lineHeight: 0.92,
            textTransform: "uppercase", letterSpacing: "-0.02em", marginBottom: 32,
            color: "#F5F0E8",
          }}>
            Every Stage<br />
            <span style={{ color: "#F0A500", fontStyle: "italic", fontWeight: 300 }}>Starts</span><br />
            Somewhere.
          </h1>

          <div style={{ width: 56, height: 2, background: "#F0A500", marginBottom: 28 }} />

          <p style={{ fontSize: "clamp(0.9rem, 2vw, 1.15rem)", color: "#8B9AAB", fontWeight: 300, maxWidth: 560, lineHeight: 1.7, marginBottom: 48 }}>
            We built the coliseum that raw talent deserves. Singers, dancers, actors, visual artists — if you have the gift, this platform gives you the global audience.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          WHAT WE ARE  —  angled split
      ══════════════════════════════════════════════════ */}
      <section style={{ background: "#F5F0E8", color: "#0D0D0D", position: "relative", overflow: "hidden" }}>

        {/* top angled cut */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 80,
          background: "#0D0D0D",
          clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 100%)",
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 24px 80px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40, alignItems: "start" }}>

            <div>
              <p style={{ fontFamily: "monospace", fontSize: 11, letterSpacing: "0.3em", color: "#E8607A", textTransform: "uppercase", marginBottom: 16 }}>[ Platform Overview ]</p>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900, textTransform: "uppercase", lineHeight: 1.05, letterSpacing: "-0.02em" }}>
                Not a showcase.<br />
                <span style={{ fontWeight: 300, fontStyle: "italic" }}>An infrastructure.</span>
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "#3A3A3A", fontWeight: 300 }}>
                Most talent platforms are glorified portfolios. We built something different — a living ecosystem where talent is discovered, validated, distributed, and monetised across borders without losing an ounce of creative control.
              </p>
              <p style={{ fontSize: "0.875rem", lineHeight: 1.75, color: "#666", fontWeight: 300 }}>
                From a dancer in Colombo to a casting director in Tokyo, from a bedroom producer in Lagos to a sync library in Los Angeles — we collapse the distance between exceptional talent and the people who need it.
              </p>
              <div style={{ width: 40, height: 2, background: "#E8607A", marginTop: 8 }} />
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          TALENT CATEGORIES
      ══════════════════════════════════════════════════ */}
      <section style={{ background: "#111111", padding: "80px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>

          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 48 }}>
            <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.02em", color: "#F5F0E8" }}>
              All Talent.<br style={{ display: "none" }} /> Every Stage.
            </h2>
            <p style={{ fontFamily: "monospace", fontSize: 11, color: "#8B9AAB", letterSpacing: "0.2em", textTransform: "uppercase" }}>4 disciplines</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 2 }}>
            {PILLARS.map((p, i) => (
              <div
                key={p.cat}
                style={{
                  background: i % 2 === 0 ? "#161616" : "#131313",
                  padding: "36px 28px",
                  borderTop: "2px solid",
                  borderColor: ["#F0A500","#E8607A","#F0A500","#E8607A"][i],
                  position: "relative", overflow: "hidden",
                  transition: "background 0.25s",
                  cursor: "default",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#1D1D1D"}
                onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? "#161616" : "#131313"}
              >
                <div style={{ fontSize: 36, marginBottom: 16 }}>{p.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em", color: "#F5F0E8", marginBottom: 10 }}>{p.cat}</div>
                <p style={{ fontSize: 13, color: "#8B9AAB", fontWeight: 300, lineHeight: 1.65 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          MISSION + VISION  —  full-bleed cinematic split
      ══════════════════════════════════════════════════ */}
      <section style={{ background: "#0D0D0D" }}>

        {/* MISSION */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          minHeight: "clamp(400px, 55vw, 620px)",
        }}>
          {/* image panel */}
          <div style={{ position: "relative", overflow: "hidden", minHeight: 320 }}>
            <img src="/about/a2.webp" alt="Our Mission" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, transparent 30%, #0D0D0D 100%)" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,13,13,0.7) 0%, transparent 50%)" }} />
            {/* amber slash accent */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, width: "100%", height: 4,
              background: "linear-gradient(to right, #F0A500, transparent)",
            }} />
            <div style={{ position: "absolute", bottom: 24, left: 28 }}>
              <p style={{ fontFamily: "monospace", fontSize: 10, color: "#F0A500", letterSpacing: "0.3em", textTransform: "uppercase" }}>Mission</p>
            </div>
          </div>

          {/* text panel */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "56px clamp(24px, 5vw, 72px)", borderLeft: "1px solid #1E1E1E" }}>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 900, textTransform: "uppercase", lineHeight: 0.95, letterSpacing: "-0.03em", color: "#F5F0E8", marginBottom: 28 }}>
              Tear Down<br />
              <span style={{ color: "#F0A500", fontStyle: "italic", fontWeight: 300 }}>Every Wall</span><br />
              Between You<br />& The World.
            </h2>
            <p style={{ fontSize: "clamp(0.875rem, 1.5vw, 1rem)", color: "#8B9AAB", fontWeight: 300, lineHeight: 1.8, maxWidth: 480, marginBottom: 28 }}>
              To systematically dismantle every structural barrier that traps exceptional talent inside a postcode. We deliver frameworks, networks, and infrastructure that turn raw discipline into irreversible global presence.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {["Reach audiences in 180+ countries", "Retain 100% of your creative rights", "Get matched to real industry opportunities"].map(t => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 6, height: 6, background: "#F0A500", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
                  <span style={{ fontSize: 13, color: "#666", fontWeight: 300 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* divider line */}
        <div style={{ height: 1, background: "#1A1A1A", margin: "0 24px" }} />

        {/* VISION */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          minHeight: "clamp(400px, 55vw, 620px)",
        }}>
          {/* text panel — left */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "56px clamp(24px, 5vw, 72px)", borderRight: "1px solid #1E1E1E", order: 0 }}>
            <p style={{ fontFamily: "monospace", fontSize: 10, color: "#E8607A", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 20 }}>Vision</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 900, textTransform: "uppercase", lineHeight: 0.95, letterSpacing: "-0.03em", color: "#F5F0E8", marginBottom: 28 }}>
              A World Where<br />
              <span style={{ color: "#E8607A", fontStyle: "italic", fontWeight: 300 }}>Talent</span><br />
              Has No Ceiling.
            </h2>
            <p style={{ fontSize: "clamp(0.875rem, 1.5vw, 1rem)", color: "#8B9AAB", fontWeight: 300, lineHeight: 1.8, maxWidth: 480, marginBottom: 32 }}>
              To pioneer a self-sustaining creative economy where independent artists operate as sophisticated global enterprises — without ever diluting their voice, their style, or their identity.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, maxWidth: 320 }}>
              {[["2030", "Target Year"], ["50+", "Countries Yr 3"]].map(([v, l]) => (
                <div key={l}>
                  <div style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 900, color: "#F5F0E8" }}>{v}</div>
                  <div style={{ fontSize: 10, fontFamily: "monospace", color: "#8B9AAB", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* image panel — right */}
          <div style={{ position: "relative", overflow: "hidden", minHeight: 320, order: 1 }}>
            <img src="/about/a1.webp" alt="Our Vision" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to left, transparent 30%, #0D0D0D 100%)" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,13,13,0.6) 0%, transparent 50%)" }} />
            <div style={{
              position: "absolute", top: 0, right: 0, width: "100%", height: 4,
              background: "linear-gradient(to left, #E8607A, transparent)",
            }} />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════════════ */}
      <section style={{ background: "#F5F0E8", color: "#0D0D0D", padding: "80px 0", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 60,
          background: "#0D0D0D", clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 100%)",
        }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 0" }}>
          <p style={{ fontFamily: "monospace", fontSize: 11, letterSpacing: "0.3em", color: "#E8607A", textTransform: "uppercase", marginBottom: 12 }}>How It Works</p>
          <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.02em", marginBottom: 56, lineHeight: 1.05 }}>
            Three Steps.<br />
            <span style={{ fontWeight: 300, fontStyle: "italic" }}>Infinite Stages.</span>
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 2 }}>
            {STEPS.map((s, i) => (
              <div key={s.n} style={{ padding: "36px 28px", borderTop: "3px solid #0D0D0D", position: "relative" }}>
                <div style={{ fontSize: "4rem", fontWeight: 900, color: "#E8E4DC", lineHeight: 1, marginBottom: 16, letterSpacing: "-0.04em" }}>{s.n}</div>
                <h3 style={{ fontSize: 15, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 12, color: "#0D0D0D" }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: "#666", fontWeight: 300, lineHeight: 1.7 }}>{s.body}</p>
                {i < STEPS.length - 1 && (
                  <div style={{ position: "absolute", top: "50%", right: -12, width: 24, height: 1, background: "#CCC", display: "none" }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CORE VALUES
      ══════════════════════════════════════════════════ */}
      <section style={{ background: "#111111", padding: "80px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <p style={{ fontFamily: "monospace", fontSize: 11, letterSpacing: "0.3em", color: "#F0A500", textTransform: "uppercase", marginBottom: 12 }}>What We Stand For</p>
          <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.02em", marginBottom: 56, color: "#F5F0E8", lineHeight: 1.05 }}>
            Principles That<br />
            <span style={{ fontWeight: 300, fontStyle: "italic", color: "#F0A500" }}>Don't Bend.</span>
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 1, border: "1px solid #1E1E1E" }}>
            {VALS.map((v, i) => (
              <div key={v.label} style={{
                padding: "36px 28px",
                borderRight: i < VALS.length - 1 ? "1px solid #1E1E1E" : "none",
                background: "#111111",
              }}>
                <div style={{ width: 32, height: 2, background: "#F0A500", marginBottom: 20 }} />
                <h3 style={{ fontSize: 14, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.04em", color: "#F5F0E8", marginBottom: 12 }}>{v.label}</h3>
                <p style={{ fontSize: 13, color: "#8B9AAB", fontWeight: 300, lineHeight: 1.7 }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════════════ */}
      <section style={{ background: "#F0A500", padding: "72px 24px", textAlign: "center" }}>
        <p style={{ fontFamily: "monospace", fontSize: 11, letterSpacing: "0.3em", color: "#0D0D0D", textTransform: "uppercase", marginBottom: 16, opacity: 0.6 }}>Ready?</p>
        <h2 style={{ fontSize: "clamp(2rem, 6vw, 5rem)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.03em", color: "#0D0D0D", lineHeight: 0.95, marginBottom: 32 }}>
          The Stage<br />Is Yours.
        </h2>
        <Link href="/join" style={{
          display: "inline-block", padding: "16px 48px",
          background: "#0D0D0D", color: "#F0A500",
          fontWeight: 800, fontSize: 13, letterSpacing: "0.12em",
          textTransform: "uppercase", textDecoration: "none",
          clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
        }}>
          Join the Platform →
        </Link>
      </section>
<TalentChatbot />
      <Footer />
    </div>
  );
}