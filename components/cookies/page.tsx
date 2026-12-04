"use client";

import React, { useState, useEffect, useRef } from "react";
import Footer from "../layout/Footer";
import HeaderNavigation from "../layout/Navbar";
import TalentChatbot from "@/components/chatbot/TalentChatbot";

/* ── Design Tokens ──────────────────────────────────────
   charcoal  #0D0D0D   off-white  #F5F0E8
   amber     #F0A500   rose       #E8607A
   slate     #8B9AAB   mid-dark   #111111
─────────────────────────────────────────────────────── */

interface CookieCategory {
  id: string;
  name: string;
  description: string;
  required: boolean;
  examples: string;
}

const COOKIE_TYPES: CookieCategory[] = [
  {
    id: "essential",
    name: "Strictly Essential Cookies",
    description: "Necessary for the core website functionality, secure user authentication, session persistence, and API gateway connectivity. These cannot be disabled.",
    required: true,
    examples: "auth_token, session_id, csrf_guard",
  },
  {
    id: "analytics",
    name: "Performance & Analytics Cookies",
    description: "Helps us measure site traffic, identify high-performing talent profiles, track network latency, and optimize edge delivery speeds.",
    required: false,
    examples: "_ga, _gid, latency_metrics",
  },
  {
    id: "functional",
    name: "Functional & Personalization",
    description: "Remembers your system theme preferences, audio/video playback settings, language selection, and interactive portfolio layouts.",
    required: false,
    examples: "theme_mode, playback_speed, lang_pref",
  },
  {
    id: "marketing",
    name: "Targeting & Talent Discovery",
    description: "Used to display customized project showcases, recommend relevant casting calls, and deliver relevant industry updates based on your interactions.",
    required: false,
    examples: "campaign_ref, targeted_recs",
  },
];

const LEGAL_INFO = [
  {
    n: "01",
    title: "What Are Cookies?",
    body: "Cookies are small cryptographic text files stored on your device to maintain context across HTTP requests, ensure session integrity, and save user choices for future visits.",
  },
  {
    n: "02",
    title: "Third-Party Storage",
    body: "We partner with verified edge infrastructure networks and secure cloud providers. Third-party cookies used for analytics or video streaming comply with strict GDPR and CCPA policies.",
  },
  {
    n: "03",
    title: "Managing Browser Settings",
    body: "In addition to our preference panel, you can block or remove cookies directly through your web browser's security settings (Chrome, Firefox, Safari, Edge).",
  },
];

export default function CookieConfigurationsPage() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  // Cookie State Management
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: true,
    functional: true,
    marketing: false,
  });

  const [savedStatus, setSavedStatus] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    if (id === "essential") return;
    setPreferences((prev) => ({
      ...prev,
      [id as keyof typeof prev]: !prev[id as keyof typeof prev],
    }));
  };

  const handleSave = () => {
    // Logic to persist cookie preferences (e.g., localStorage or API call)
    localStorage.setItem("cookie_preferences", JSON.stringify(preferences));
    setSavedStatus("Preferences updated successfully!");
    setTimeout(() => setSavedStatus(null), 3000);
  };

  const handleAcceptAll = () => {
    const allEnabled = {
      essential: true,
      analytics: true,
      functional: true,
      marketing: true,
    };
    setPreferences(allEnabled);
    localStorage.setItem("cookie_preferences", JSON.stringify(allEnabled));
    setSavedStatus("All cookie categories enabled!");
    setTimeout(() => setSavedStatus(null), 3000);
  };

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
          minHeight: "65vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(8, 8, 8, 0.90), rgba(8, 8, 8, 0.90)), url('/about/3.webp')",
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
            position: "relative",
            zIndex: 2,
            maxWidth: 1200,
            margin: "0 auto",
            padding: "140px 24px 60px",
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
            [ Privacy Controls ]
          </p>
          <h1
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
              fontWeight: 900,
              lineHeight: 0.95,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              marginBottom: 28,
              color: "#F5F0E8",
            }}
          >
            Cookie<br />
            <span style={{ color: "#F0A500", fontStyle: "italic", fontWeight: 300 }}>
              Configurations
            </span><br />
            & Privacy
          </h1>

          <div
            style={{
              width: 56,
              height: 2,
              background: "#F0A500",
              marginBottom: 24,
            }}
          />

          <p
            style={{
              fontSize: "clamp(0.9rem, 1.8vw, 1.1rem)",
              color: "#8B9AAB",
              fontWeight: 300,
              maxWidth: 580,
              lineHeight: 1.7,
            }}
          >
            Manage your digital footprint. Customize how we store cookies and tracking tokens to tailor your viewing and profile navigation experience.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          INTERACTIVE PREFERENCE CENTER
      ══════════════════════════════════════════════════ */}
      <section style={{ background: "#111111", padding: "80px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 20,
              marginBottom: 40,
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "monospace",
                  fontSize: 11,
                  letterSpacing: "0.3em",
                  color: "#F0A500",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                Data Privacy Preferences
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
                  fontWeight: 900,
                  textTransform: "uppercase",
                  color: "#F5F0E8",
                  letterSpacing: "-0.02em",
                }}
              >
                Manage Cookie Categories
              </h2>
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                onClick={handleAcceptAll}
                style={{
                  padding: "12px 24px",
                  background: "transparent",
                  border: "1px solid #F0A500",
                  color: "#F0A500",
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                Accept All Cookies
              </button>
              <button
                onClick={handleSave}
                style={{
                  padding: "12px 28px",
                  background: "#F0A500",
                  border: "none",
                  color: "#0D0D0D",
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  clipPath:
                    "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))",
                }}
              >
                Save Preferences
              </button>
            </div>
          </div>

          {savedStatus && (
            <div
              style={{
                background: "rgba(240, 165, 0, 0.15)",
                borderLeft: "4px solid #F0A500",
                color: "#F0A500",
                padding: "12px 20px",
                fontSize: 13,
                marginBottom: 24,
                fontFamily: "monospace",
              }}
            >
              {savedStatus}
            </div>
          )}

          {/* Cookie Toggles Stack */}
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {COOKIE_TYPES.map((type, i) => {
              const isChecked = preferences[type.id as keyof typeof preferences];
              return (
                <div
                  key={type.id}
                  style={{
                    background: i % 2 === 0 ? "#161616" : "#131313",
                    padding: "28px 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 24,
                    borderLeft: `3px solid ${isChecked ? "#F0A500" : "transparent"}`,
                    transition: "all 0.2s",
                  }}
                >
                  <div style={{ maxWidth: 750 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        marginBottom: 8,
                      }}
                    >
                      <h3
                        style={{
                          fontSize: 16,
                          fontWeight: 800,
                          textTransform: "uppercase",
                          color: "#F5F0E8",
                          letterSpacing: "0.02em",
                        }}
                      >
                        {type.name}
                      </h3>
                      {type.required && (
                        <span
                          style={{
                            background: "#E8607A",
                            color: "#FFF",
                            fontSize: 9,
                            fontFamily: "monospace",
                            padding: "2px 8px",
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                          }}
                        >
                          Always Active
                        </span>
                      )}
                    </div>
                    <p
                      style={{
                        fontSize: 13,
                        color: "#8B9AAB",
                        fontWeight: 300,
                        lineHeight: 1.6,
                        marginBottom: 8,
                      }}
                    >
                      {type.description}
                    </p>
                    <div
                      style={{
                        fontSize: 11,
                        fontFamily: "monospace",
                        color: "#666",
                      }}
                    >
                      Key Identifiers: <span style={{ color: "#A0A0A0" }}>{type.examples}</span>
                    </div>
                  </div>

                  {/* Switch Toggle */}
                  <button
                    onClick={() => handleToggle(type.id)}
                    disabled={type.required}
                    style={{
                      width: 52,
                      height: 28,
                      borderRadius: 14,
                      background: isChecked ? "#F0A500" : "#333",
                      position: "relative",
                      border: "none",
                      cursor: type.required ? "not-allowed" : "pointer",
                      opacity: type.required ? 0.7 : 1,
                      transition: "background 0.2s",
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        background: "#0D0D0D",
                        position: "absolute",
                        top: 4,
                        left: isChecked ? 28 : 4,
                        transition: "left 0.2s",
                      }}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          LEGAL & INFORMATIONAL ARTICLES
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
            Information Policy
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              marginBottom: 48,
              lineHeight: 1.05,
            }}
          >
            Understanding Our Data Policy.<br />
            <span style={{ fontWeight: 300, fontStyle: "italic" }}>
              Total Transparency.
            </span>
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 2,
            }}
          >
            {LEGAL_INFO.map((item) => (
              <div
                key={item.n}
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
                  {item.n}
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
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: "#666",
                    fontWeight: 300,
                    lineHeight: 1.7,
                  }}
                >
                  {item.body}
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
            LAST UPDATED: AUGUST 2026 — COOKIE POLICY SPECIFICATION V1.4
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CONTACT BANNER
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
          Have Privacy Questions?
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
          Contact Our Data Protection<br />& Compliance Officer.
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
          Submit Privacy Inquiry →
        </a>
      </section>

      <TalentChatbot />
      <Footer />
    </div>
  );
}