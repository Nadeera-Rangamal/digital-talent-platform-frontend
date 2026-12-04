"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Footer from "../layout/Footer";
import HeaderNavigation from "../layout/Navbar";
import TalentChatbot from "@/components/chatbot/TalentChatbot";

/* ── Design Tokens ──────────────────────────────────────
   charcoal  #0D0D0D   off-white  #F5F0E8
   amber     #F0A500   rose       #E8607A
   slate     #8B9AAB   mid-dark   #111111
─────────────────────────────────────────────────────── */

const PRINCIPLES = [
  {
    icon: "🔒",
    title: "Data Security First",
    desc: "We implement robust encryption and security protocols to ensure your personal data and content remain completely safe and protected from unauthorized access.",
  },
  {
    icon: "👁️",
    title: "Transparency & Clarity",
    desc: "We clear the air about how we collect, process, and use your data. No hidden clauses or confusing jargon — just simple and transparent policies.",
  },
  {
    icon: "👤",
    title: "User Control & Ownership",
    desc: "You own your data and uploaded content. You have full control to view, update, export, or permanently delete your profile and account details at any time.",
  },
  {
    icon: "🛡️",
    title: "Minimal Data Collection",
    desc: "We only collect information essential for delivering our services, evaluating talent metrics, and continuously improving your user experience.",
  },
];

const SECTIONS = [
  {
    n: "01",
    title: "How We Handle Your Information",
    body: "When you submit your showcase content or interact with other profiles, we collect minimal operational data such as your name, email address, location, and uploaded media files. This data is strictly utilized to render services, monitor AI-driven feedback analytics, and display user talents safely.",
  },
  {
    n: "02",
    title: "Third-Party Sharing Policy",
    body: "We do not sell, lease, or distribute your personal records to third-party advertisers. Data is only processed internally or shared with authorized automated processing engines under strict confidentiality agreements.",
  },
  {
    n: "03",
    title: "Your Data Rights",
    body: "You maintain full autonomy over your data. Whether requesting data deletion, updating talent profile metrics, or auditing processed AI inputs, our support team ensures compliance within statutory response timelines.",
  },
];

export default function PrivacyPage() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  /* Subtle parallax spotlight effect on mouse move */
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
      style={{
        fontFamily: "'Inter', sans-serif",
        background: "#0D0D0D",
        color: "#F5F0E8",
        minHeight: "100vh",
      }}
    >
      <HeaderNavigation />

      {/* ══════════════════════════════════════════════════
          HERO — Spotlight Stage
      ══════════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "75vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Dark Background Pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(8, 8, 8, 0.88), rgba(8, 8, 8, 0.88)), url('/about/3.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Spotlight Glow */}
        <div
          ref={spotlightRef}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            transition: "background 0.4s ease",
            background:
              "radial-gradient(ellipse 55% 55% at 40% 52%, rgba(240,165,0,0.10) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Scan line texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            opacity: 0.035,
            pointerEvents: "none",
            backgroundImage:
              "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 4px)",
          }}
        />

        {/* Hero Content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: 1200,
            margin: "0 auto",
            padding: "140px 24px 80px",
            width: "100%",
          }}
        >
          <p
            style={{
              fontFamily: "monospace",
              fontSize: 11,
              letterSpacing: "0.3em",
              color: "#E8607A",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            [ Trust & Compliance ]
          </p>
          <h1
            style={{
              fontSize: "clamp(2.8rem, 7vw, 6rem)",
              fontWeight: 900,
              lineHeight: 0.95,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              marginBottom: 32,
              color: "#F5F0E8",
            }}
          >
            Privacy<br />
            <span style={{ color: "#F0A500", fontStyle: "italic", fontWeight: 300 }}>
              Principles
            </span><br />
            & Data Safeguards
          </h1>

          <div
            style={{
              width: 56,
              height: 2,
              background: "#F0A500",
              marginBottom: 28,
            }}
          />

          <p
            style={{
              fontSize: "clamp(0.9rem, 2vw, 1.15rem)",
              color: "#8B9AAB",
              fontWeight: 300,
              maxWidth: 580,
              lineHeight: 1.7,
            }}
          >
            Your creative work and personal identity are sacred. Here is how we safeguard your data and respect your sovereignty on our platform.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          OVERVIEW — Angled Cut Section
      ══════════════════════════════════════════════════ */}
      <section
        style={{
          background: "#F5F0E8",
          color: "#0D0D0D",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top angled clip */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 60,
            background: "#0D0D0D",
            clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 100%)",
          }}
        />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 24px 80px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 40,
              alignItems: "start",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "monospace",
                  fontSize: 11,
                  letterSpacing: "0.3em",
                  color: "#E8607A",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                [ Our Guarantee ]
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.8rem, 4vw, 3rem)",
                  fontWeight: 900,
                  textTransform: "uppercase",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                }}
              >
                Your Data.<br />
                <span style={{ fontWeight: 300, fontStyle: "italic" }}>
                  Your Sovereignty.
                </span>
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <p
                style={{
                  fontSize: "1rem",
                  lineHeight: 1.75,
                  color: "#3A3A3A",
                  fontWeight: 300,
                }}
              >
                We build tools for independent creators to shine on global stages. We don't build monetization models around exploiting or selling your sensitive data.
              </p>
              <p
                style={{
                  fontSize: "0.875rem",
                  lineHeight: 1.75,
                  color: "#666",
                  fontWeight: 300,
                }}
              >
                Every metric, video, and comment analyzed on our platform is handled with end-to-end security protocols to keep your IP protected at all times.
              </p>
              <div
                style={{
                  width: 40,
                  height: 2,
                  background: "#E8607A",
                  marginTop: 8,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CORE PRIVACY PILLARS
      ══════════════════════════════════════════════════ */}
      <section style={{ background: "#111111", padding: "80px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: 48,
            }}
          >
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)",
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "-0.02em",
                color: "#F5F0E8",
              }}
            >
              The Four<br />
              Pillars of Privacy.
            </h2>
            <p
              style={{
                fontFamily: "monospace",
                fontSize: 11,
                color: "#8B9AAB",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              Guaranteed Standards
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 2,
            }}
          >
            {PRINCIPLES.map((p, i) => (
              <div
                key={p.title}
                style={{
                  background: i % 2 === 0 ? "#161616" : "#131313",
                  padding: "36px 28px",
                  borderTop: "2px solid",
                  borderColor: ["#F0A500", "#E8607A", "#F0A500", "#E8607A"][i],
                  position: "relative",
                  overflow: "hidden",
                  transition: "background 0.25s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#1D1D1D")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background =
                    i % 2 === 0 ? "#161616" : "#131313")
                }
              >
                <div style={{ fontSize: 36, marginBottom: 16 }}>{p.icon}</div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: "#F5F0E8",
                    marginBottom: 10,
                  }}
                >
                  {p.title}
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: "#8B9AAB",
                    fontWeight: 300,
                    lineHeight: 1.65,
                  }}
                >
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          DETAILED POLICY SECTIONS
      ══════════════════════════════════════════════════ */}
      <section
        style={{
          background: "#F5F0E8",
          color: "#0D0D0D",
          padding: "80px 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 60,
            background: "#111111",
            clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 100%)",
          }}
        />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 0" }}>
          <p
            style={{
              fontFamily: "monospace",
              fontSize: 11,
              letterSpacing: "0.3em",
              color: "#E8607A",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            Policy Breakdown
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              marginBottom: 56,
              lineHeight: 1.05,
            }}
          >
            Detailed Policies.<br />
            <span style={{ fontWeight: 300, fontStyle: "italic" }}>
              Zero Fine Print.
            </span>
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 2,
            }}
          >
            {SECTIONS.map((s) => (
              <div
                key={s.n}
                style={{
                  padding: "36px 28px",
                  borderTop: "3px solid #0D0D0D",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    fontSize: "4rem",
                    fontWeight: 900,
                    color: "#E8E4DC",
                    lineHeight: 1,
                    marginBottom: 16,
                    letterSpacing: "-0.04em",
                  }}
                >
                  {s.n}
                </div>
                <h3
                  style={{
                    fontSize: 15,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    marginBottom: 12,
                    color: "#0D0D0D",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: "#666",
                    fontWeight: 300,
                    lineHeight: 1.7,
                  }}
                >
                  {s.body}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 40,
              paddingTop: 20,
              borderTop: "1px solid #DDD",
              fontSize: 12,
              fontFamily: "monospace",
              color: "#888",
            }}
          >
            LAST UPDATED: AUGUST 2026 — VERSION 2.4
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CTA / CONTACT BANNER
      ══════════════════════════════════════════════════ */}
      <section style={{ background: "#F0A500", padding: "72px 24px", textAlign: "center" }}>
        <p
          style={{
            fontFamily: "monospace",
            fontSize: 11,
            letterSpacing: "0.3em",
            color: "#0D0D0D",
            textTransform: "uppercase",
            marginBottom: 16,
            opacity: 0.6,
          }}
        >
          Have Questions?
        </p>
        <h2
          style={{
            fontSize: "clamp(2rem, 5vw, 4.2rem)",
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            color: "#0D0D0D",
            lineHeight: 0.95,
            marginBottom: 32,
          }}
        >
          Reach Our Privacy<br />Team Directly.
        </h2>
        <a
          href="mailto:privacy@yourdomain.com"
          style={{
            display: "inline-block",
            padding: "16px 48px",
            background: "#0D0D0D",
            color: "#F0A500",
            fontWeight: 800,
            fontSize: 13,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            textDecoration: "none",
            clipPath:
              "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
          }}
        >
          Contact Privacy Officer →
        </a>
      </section>

      <TalentChatbot />
      <Footer />
    </div>
  );
}