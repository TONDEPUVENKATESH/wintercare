// ============================================
// WinterCare - SahayChat.jsx
// Sahay chatbot UI - chat window, voice, language chips
// ============================================

import React, { useState, useRef, useEffect } from "react";
import ChatCards from "./ChatCards.jsx";
const LANGS = [
  ["en", "English"],
  ["hi", "हिंदी"],
  ["te", "తెలుగు"],
  ["ta", "தமிழ்"],
  ["kn", "ಕನ್ನಡ"],
  ["ml", "മലയാളം"],
  ["bn", "বাংলা"],
  ["mr", "मराठी"],
];
const LOCALE = {
  en: "en-IN",
  hi: "hi-IN",
  te: "te-IN",
  ta: "ta-IN",
  kn: "kn-IN",
  ml: "ml-IN",
  bn: "bn-IN",
  mr: "mr-IN",
};
const CHIPS = {
  en: ["🏠 Shelter near me", "🧣 Need blanket", "📍 Report someone", "🌡 How cold tonight?"],
  hi: ["🏠 Paas me shelter", "🧣 Kambal chahiye", "📍 Report karein", "🌡 Aaj kitni thand?"],
  te: ["🏠 దగ్గరలో షెల్టర్", "🧣 బ్లాంకెట్ కావాలి", "📍 రిపోర్ట్ చేయాలి", "🌡 ఈరోజు చలి ఎంత?"],
  ta: ["🏠 அருகில் shelter", "🧣 போர்வை வேண்டும்", "📍 Report செய்ய", "🌡 இன்று குளிர்?"],
  kn: ["🏠 ಹತ್ತಿರ shelter", "🧣 ಕಂಬಳಿ ಬೇಕು", "📍 ವರದಿ ಮಾಡಿ", "🌡 ಇಂದು ಚಳಿ?"],
  ml: ["🏠 അടുത്ത shelter", "🧣 പുതപ്പ് വേണം", "📍 റിപ്പോർട്ട് ചെയ്യുക", "🌡 ഇന്ന് തണുപ്പ്?"],
  bn: ["🏠 কাছের shelter", "🧣 কম্বল চাই", "📍 রিপোর্ট করুন", "🌡 আজ কত ঠান্ডা?"],
  mr: ["🏠 जवळ shelter", "🧣 ब्लँकेट हवं", "📍 रिपोर्ट करा", "🌡 आज किती थंडी?"],
};

// ----- detectLang -----
function detectLang(t) {
  if (/[\u0C00-\u0C7F]/.test(t)) return "te";
  if (/[\u0B80-\u0BFF]/.test(t)) return "ta";
  if (/[\u0C80-\u0CFF]/.test(t)) return "kn";
  if (/[\u0D00-\u0D7F]/.test(t)) return "ml";
  if (/[\u0980-\u09FF]/.test(t)) return "bn";
  if (/[\u0900-\u097F]/.test(t)) return "hi";
  return null;
}

// ----- SahayChat -----
export default function SahayChat() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState(() => localStorage.getItem("sahay-lang") || "en");
  const [voiceMode, setVoiceMode] = useState(false);
  const [msgs, setMsgs] = useState([
    {
      from: "bot",
      text: "Namaste! I'm Sahay 🙏 Winter help in your language. Ask for shelter, blanket, food, or report someone in need.",
    },
  ]);
  const [inp, setInp] = useState("");
  const [typing, setTyping] = useState(false);
  const [listening, setListening] = useState(false);
  const scrollRef = useRef(null);
  const userId = useRef(
    localStorage.getItem("sahay-user") || "web-" + Math.random().toString(36).slice(2, 9),
  );
  useEffect(() => {
    localStorage.setItem("sahay-user", userId.current);
  }, []);
  useEffect(() => {
    localStorage.setItem("sahay-lang", lang);
  }, [lang]);
  useEffect(() => {
    const f = () => setOpen(true);
    window.addEventListener("open-sahay", f);
    return () => window.removeEventListener("open-sahay", f);
  }, []);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, open]);
  const speak = (text, l = lang) => {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = LOCALE[l] || "en-IN";
      const vs = window.speechSynthesis.getVoices();
      const fem = /heera|priya|zira|aria|jenny|sara|veena|lekha|kajal|swara|female|woman|girl/i;
      const v =
        vs.find((x) => x.lang && x.lang.startsWith(u.lang.slice(0, 2)) && fem.test(x.name)) ||
        vs.find((x) => fem.test(x.name)) ||
        vs.find((x) => x.lang && x.lang.startsWith(u.lang.slice(0, 2)));
      if (v) u.voice = v;
      u.pitch = 1.3;
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };
  const send = async (q) => {
    const text = (q ?? inp).trim();
    if (!text || typing) return;
    const detected = detectLang(text);
    const useLang = detected || lang;
    if (detected) setLang(detected);
    setMsgs((m) => [...m, { from: "user", text }]);
    setInp("");
    setTyping(true);
    try {
      const r = await fetch((import.meta.env.VITE_API_URL || "http://localhost:4000/api") + "/sahay/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: userId.current, text, language: useLang }),
      }).then((r) => r.json());
      const reply = r.reply || "Sorry, I could not understand. Please try again.";
      setMsgs((m) => [...m, { from: "bot", text: reply, cards: r.cards }]);
      if (voiceMode) speak(reply, useLang);
    } catch (e) {
      setMsgs((m) => [
        ...m,
        { from: "bot", text: "⚠ Server not running. Start backend, then tap your question again." },
      ]);
    } finally {
      setTyping(false);
    }
  };
  const startVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Voice not supported in this browser. Please type.");
      return;
    }
    const rec = new SR();
    rec.lang = LOCALE[lang] || "en-IN";
    rec.interimResults = false;
    setListening(true);
    rec.onresult = (e) => {
      setListening(false);
      send(e.results[0][0].transcript);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };
  const clear = () =>
    setMsgs([{ from: "bot", text: "Namaste! I'm Sahay 🙏 How can I help you tonight?" }]);
  if (!open)
    return (
      <button
        onClick={() => setOpen(true)}
        aria-label="Open Sahay chat"
        style={{
          position: "fixed",
          right: 18,
          bottom: 18,
          zIndex: 999,
          display: "flex",
          alignItems: "center",
          gap: 9,
          background: "linear-gradient(135deg,#f97316,#ea580c)",
          color: "#fff",
          border: 0,
          padding: "13px 18px",
          borderRadius: 999,
          fontWeight: 800,
          boxShadow: "0 16px 36px rgba(234,88,12,.38)",
          cursor: "pointer",
        }}
      >
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: 999,
            background: "#fff",
            color: "#ea580c",
            display: "grid",
            placeItems: "center",
          }}
        >
          S
        </span>
        Sahay • Help
      </button>
    );
  return (
    <div
      role="dialog"
      aria-label="Sahay assistant"
      style={{
        position: "fixed",
        right: 14,
        bottom: 14,
        zIndex: 999,
        width: 400,
        maxWidth: "calc(100vw - 20px)",
        height: 600,
        maxHeight: "calc(100vh - 24px)",
        background: "#fffbf2",
        border: "1px solid #f0e2c8",
        borderRadius: 24,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxShadow: "0 28px 70px rgba(80,50,10,.28)",
        fontFamily: "Inter,system-ui,sans-serif",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg,#17352a,#0f5132)",
          color: "#fff",
          padding: "14px 16px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span
              style={{
                width: 40,
                height: 40,
                borderRadius: 999,
                background: "#fff",
                color: "#ea580c",
                display: "grid",
                placeItems: "center",
                fontWeight: 900,
                fontSize: 19,
              }}
            >
              S
            </span>
            <div>
              <b style={{ fontSize: 18 }}>Sahay</b>
              <div style={{ fontSize: 12, opacity: 0.88 }}>
                ● Online • Winter help in your language
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button
              onClick={clear}
              title="Clear chat"
              style={{
                background: "rgba(255,255,255,.16)",
                color: "#fff",
                border: 0,
                borderRadius: 9,
                padding: "7px 9px",
                cursor: "pointer",
              }}
            >
              ↺
            </button>
            <button
              onClick={() => setVoiceMode(!voiceMode)}
              title="Voice replies"
              style={{
                background: voiceMode ? "#ea580c" : "rgba(255,255,255,.16)",
                color: "#fff",
                border: 0,
                borderRadius: 9,
                padding: "7px 9px",
                cursor: "pointer",
              }}
            >
              🎙
            </button>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              style={{
                background: "transparent",
                color: "#fff",
                border: 0,
                fontSize: 24,
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 11, flexWrap: "wrap" }}>
          {LANGS.map(([c, l]) => (
            <button
              key={c}
              onClick={() => setLang(c)}
              style={{
                background: lang === c ? "#fff" : "transparent",
                color: lang === c ? "#14532d" : "#fff",
                border: "1px solid rgba(255,255,255,.45)",
                borderRadius: 999,
                padding: "4px 9px",
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: 14,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          background: "linear-gradient(180deg,#fffbf2,#fff3dd)",
        }}
      >
        {msgs.map((m, i) => (
          <div
            key={i}
            style={{ alignSelf: m.from === "user" ? "flex-end" : "flex-start", maxWidth: "90%" }}
          >
            <div
              style={{
                background: m.from === "user" ? "linear-gradient(135deg,#f97316,#ea580c)" : "#fff",
                color: m.from === "user" ? "#fff" : "#1f2937",
                border: m.from === "user" ? "0" : "1px solid #f0e2c8",
                padding: "10px 13px",
                borderRadius: m.from === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                fontSize: 14,
                lineHeight: 1.55,
                whiteSpace: "pre-wrap",
                boxShadow: "0 6px 18px rgba(120,80,20,.08)",
              }}
            >
              {m.text}
            </div>
            {m.from === "bot" && (
              <button
                onClick={() => speak(m.text)}
                style={{
                  fontSize: 11,
                  background: "none",
                  border: 0,
                  color: "#c2410c",
                  marginTop: 3,
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                🔊 Listen
              </button>
            )}
            {m.cards?.map((c, j) => (
              <ChatCards key={j} card={c} />
            ))}
          </div>
        ))}
        {typing && (
          <div
            style={{
              background: "#fff",
              border: "1px solid #f0e2c8",
              padding: "10px 13px",
              borderRadius: "18px 18px 18px 4px",
              alignSelf: "flex-start",
              fontSize: 13,
              color: "#6b7280",
            }}
          >
            ● ● ● Sahay is typing…
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          gap: 6,
          padding: "9px 11px",
          flexWrap: "wrap",
          borderTop: "1px solid #f0e2c8",
          background: "#fff",
        }}
      >
        {(CHIPS[lang] || CHIPS.en).map((c) => (
          <button
            key={c}
            onClick={() => send(c)}
            style={{
              fontSize: 12,
              background: "#fff7ed",
              border: "1px solid #fed7aa",
              color: "#9a3412",
              borderRadius: 999,
              padding: "6px 10px",
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          gap: 7,
          padding: 11,
          borderTop: "1px solid #f0e2c8",
          background: "#fff",
        }}
      >
        <button
          onClick={startVoice}
          aria-label="Voice input"
          style={{
            background: listening ? "#ea580c" : "#fff7ed",
            color: listening ? "#fff" : "#111",
            border: "1px solid #fed7aa",
            borderRadius: 12,
            padding: "0 13px",
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          {listening ? "●" : "🎙"}
        </button>
        <input
          value={inp}
          onChange={(e) => setInp(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Type in Telugu, Hindi, Tamil…"
          style={{
            flex: 1,
            border: "1.5px solid #eadfc6",
            borderRadius: 12,
            padding: "12px 13px",
            fontSize: 14,
            outline: "none",
            minWidth: 0,
          }}
        />
        <button
          onClick={() => send()}
          disabled={typing}
          style={{
            background: "linear-gradient(135deg,#f97316,#ea580c)",
            color: "#fff",
            border: 0,
            borderRadius: 12,
            padding: "0 18px",
            fontWeight: 800,
            cursor: "pointer",
            opacity: typing ? 0.6 : 1,
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
