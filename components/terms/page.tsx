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

const DEPLOYMENT_RULES = [
  {
    icon: "🚀",
    title: "Instant Edge Distribution",
    desc: "Once deployed, your media showcases and talent applications are propagated instantly across our global CDN nodes for zero-latency streaming.",
  },
  {
    icon: "🔒",
    title: "100% IP Ownership Safeguard",
    desc: "Deploying code, audio, or media on our network does NOT transfer your Intellectual Property. You maintain absolute ownership and control.",
  },
  {
    icon: "🛡️",
    title: "Automated Content Verification",
    desc: "All incoming assets are scanned via AI safety models to ensure compliance with global digital standards, copyright, and security guidelines.",
  },
  {
    icon: "⚡",
    title: "99.9% Uptime Commitment",
    desc: "Our server infrastructure ensures your digital portfolio remains high-performing and accessible to global agencies and scouts 24/7.",
  },
];

const TERMS_SECTIONS = [
  {
    n: "01",
    title: "Content & Code Eligibility",
    body: "All video, audio, code snippets, and design files deployed must be original or fully licensed by the developer or creator. Uploading maliciously obfuscated scripts, pirated assets, or unauthorized copyright material will result in instant account isolation.",
  },
  {
    n: "02",
    title: "Non-Exclusive Global License",
    body: "By initiating deployment, you grant our network a non-exclusive, worldwide, royalty-free license to transcode, render, index, and stream your media specifically for talent discovery, agency evaluation, and global showcasing.",
  },
  {
    n: "03",
    title: "Bandwidth & Fair Usage Policy",
    body: "To ensure equal performance for all creators, automated bot traffic or artificial view-inflation mechanisms targeting deployed assets are strictly prohibited and monitored by our edge infrastructure.",
  },
  {
    n: "04",
    title: "Deprovisioning & Cache Removal",
    body: "Creators can purge or archive deployed projects anytime from their dashboard. Complete de-indexing and deletion from global edge caches are guaranteed within 24 to 48 hours.",
  },
  {
    n: "05",
    title: "Service Level & Downtime Liability",
    body: "While we maintain redundant cloud availability, scheduled infrastructure maintenance or upstream vendor disruptions may cause brief outages. We are not liable for lost commercial opportunities during routine service windows.",
  },
  {
    n: "06",
    title: "DMCA & Copyright Enforcement",
    body: "We comply with international digital copyright legislation. Verified takedown notices will lead to immediate temporary suspension of the flagged deployed assets pending dispute resolution.",
  },
];

export default function TermsOfDeploymentPage() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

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
          HERO SECTION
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
            [ Infrastructure & Governance ]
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
            Terms Of<br />
            <span style={{ color: "#F0A500", fontStyle: "italic", fontWeight: 300 }}>
              Deployment
            </span><br />
            & Protocols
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
            Clear guidelines on how your code, assets, and media portfolios are hosted, secured, and distributed across our global network.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          OVERVIEW SECTION
      ══════════════════════════════════════════════════ */}
      <section
        style={{
          background: "#F5F0E8",
          color: "#0D0D0D",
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
                [ Protocol Standards ]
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
                Engineered For Scale.<br />
                <span style={{ fontWeight: 300, fontStyle: "italic" }}>
                  Governed By Integrity.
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
                Our deployment framework handles asset hosting, automated optimization, and secure distribution transparently without infringing on creator rights.
              </p>
              <p
                style={{
                  fontSize: "0.875rem",
                  lineHeight: 1.75,
                  color: "#666",
                  fontWeight: 300,
                }}
              >
                By publishing work on our platform, you agree to adhere to technical reliability standards and ethical content policies designed to protect developers, artists, and partners.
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
          DEPLOYMENT PILLARS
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
              Core Deployment<br />
              Guarantees.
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
              Standard Specifications
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 2,
            }}
          >
            {DEPLOYMENT_RULES.map((rule, i) => (
              <div
                key={rule.title}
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
                <div style={{ fontSize: 36, marginBottom: 16 }}>{rule.icon}</div>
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
                  {rule.title}
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: "#8B9AAB",
                    fontWeight: 300,
                    lineHeight: 1.65,
                  }}
                >
                  {rule.desc}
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
            Operational Terms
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
            Detailed Legal Articles.<br />
            <span style={{ fontWeight: 300, fontStyle: "italic" }}>
              Zero Hidden Ambiguity.
            </span>
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 2,
            }}
          >
            {TERMS_SECTIONS.map((s) => (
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
            LAST REVISED: AUGUST 2026 — DEPLOYMENT PROTOCOL V2.0
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CTA SECTION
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
          Deployment Legal Inquiry?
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
          Contact Engineering<br />& Legal Operations.
        </h2>
        <a
          href="mailto:legal@yourdomain.com"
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
          Contact Operations Team →
        </a>
      </section>

      <TalentChatbot />
      <Footer />
    </div>
  );
}