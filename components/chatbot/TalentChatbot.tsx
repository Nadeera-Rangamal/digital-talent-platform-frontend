"use client";
import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

type ChatMessage = {
  id: string;
  role: "user" | "bot";
  text: string;
  personName?: string;
};

const AI_BASE = "http://localhost:8001";

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "bot",
  text: "Hey! I'm the Talent AI — ask me about music, dance, acting, or art and I'll dig up something interesting.",
};

export default function TalentChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages, open]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${AI_BASE}/chatbot`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();

      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        role: "bot",
        text: data.answer || "I couldn't find anything on that.",
        personName: data.person_name || undefined,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("Chatbot request failed:", err);
      setMessages((prev) => [
        ...prev,
        { id: `err-${Date.now()}`, role: "bot", text: "Sorry, I'm having trouble connecting right now." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  if (!mounted) return null;

  const content = (
    <>
      {/* FLOATING ICON BUTTON */}
      <button
        onClick={() => setOpen((p) => !p)}
        aria-label="Open Talent AI chat"
        className="hover:scale-110"
        style={{
          position: "fixed",
          bottom: "max(24px, env(safe-area-inset-bottom))",
          right: "max(24px, env(safe-area-inset-right))",
          zIndex: 999999,
          width: 58,
          height: 58,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F0A500",
          borderRadius: "50%",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 8px 30px rgba(240,165,0,0.45)",
          transition: "transform 0.3s",
        }}
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0D0D0D" strokeWidth="2.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#0D0D0D">
            <path d="M12 2C6.48 2 2 6.03 2 11c0 2.61 1.24 4.96 3.24 6.6-.14 1.15-.62 2.6-1.24 3.6 1.6-.2 3.2-.8 4.4-1.6.8.2 1.68.4 2.6.4 5.52 0 10-4.03 10-9S17.52 2 12 2z" />
          </svg>
        )}
        {!open && (
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background: "#F0A500",
              opacity: 0.25,
            }}
            className="animate-ping"
          />
        )}
      </button>

      {/* CHAT PANEL */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "96px",
            right: "max(24px, env(safe-area-inset-right))",
            width: "calc(100vw - 32px)",
            maxWidth: "380px",
            height: "520px",
            maxHeight: "calc(100vh - 120px)",
            display: "flex",
            flexDirection: "column",
            background: "#111214",
            border: "1px solid #2A2A2A",
            borderRadius: "14px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
            zIndex: 999999,
            overflow: "hidden",
          }}
        >
          {/* HEADER (Fixed Top) */}
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{
              background: "#0B0B0D",
              borderBottom: "1px solid #222",
              flexShrink: 0,
            }}
          >
            <div>
              <div className="text-xs font-black uppercase tracking-widest" style={{ color: "#F5F0E8" }}>
                Talent AI
              </div>
              <div className="font-mono text-[10px]" style={{ color: "#555" }}>
                Music · Dance · Acting · Art
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              style={{ background: "none", border: "none", color: "#666", cursor: "pointer" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* CHAT BODY (Only this part scrolls) */}
          <div
            ref={scrollRef}
            style={{
              flex: "1 1 auto",
              overflowY: "auto",
              minHeight: 0,
              padding: "16px 12px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className="max-w-[85%] px-3 py-2 text-xs font-light leading-relaxed break-words"
                  style={{
                    background: m.role === "user" ? "#F0A500" : "#1B1B1D",
                    color: m.role === "user" ? "#0D0D0D" : "#E5E1D8",
                    borderRadius: m.role === "user" ? "10px 10px 2px 10px" : "10px 10px 10px 2px",
                    fontWeight: m.role === "user" ? 700 : 400,
                  }}
                >
                  {m.text}
                  {m.personName && (
                    <div
                      className="mt-1.5 inline-block font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5"
                      style={{ background: "rgba(240,165,0,0.15)", color: "#F0A500" }}
                    >
                      {m.personName}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div
                  className="px-3 py-2 font-mono text-[10px] uppercase tracking-widest"
                  style={{ background: "#1B1B1D", color: "#666", borderRadius: "10px 10px 10px 2px" }}
                >
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* INPUT FORM (Fixed Bottom) */}
          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 px-3 py-3"
            style={{
              borderTop: "1px solid #222",
              background: "#0B0B0D",
              flexShrink: 0,
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about music, dance, acting..."
              className="flex-1 outline-none text-xs px-3 py-2.5"
              style={{ background: "#1B1B1D", border: "1px solid #2A2A2A", color: "#F5F0E8", borderRadius: 8 }}
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="flex items-center justify-center flex-shrink-0"
              style={{
                width: 38,
                height: 38,
                background: input.trim() ? "#F0A500" : "#2A2A2A",
                borderRadius: 8,
                border: "none",
                cursor: input.trim() ? "pointer" : "not-allowed",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill={input.trim() ? "#0D0D0D" : "#555"}>
                <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );

  return createPortal(content, document.body);
}