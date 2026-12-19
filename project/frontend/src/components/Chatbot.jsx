// ============================================
// WinterCare - Chatbot.jsx
// Old chatbot component
// ============================================

import React, { useState } from "react";

// ----- Chatbot -----
export default function Chatbot({ lang }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    {
      from: "bot",
      text:
        lang === "te"
          ? "Namaste! Nenu WinterCare Assistant. Shelter / Report / Status ani adagandi."
          : lang === "hi"
            ? "Namaste! Main WinterCare Assistant hoon. Shelter, Report ya Status poochiye."
            : "Hi! I'm WinterCare Assistant. Ask me for a shelter, to report help, or a report status like WC-1042.",
    },
  ]);
  const [inp, setInp] = useState("");
  const send = async () => {
    if (!inp.trim()) return;
    const q = inp;
    setMsgs((m) => [...m, { from: "user", text: q }]);
    setInp("");
    const r = await fetch("http://localhost:4000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: q, lang }),
    }).then((r) => r.json());
    setMsgs((m) => [...m, { from: "bot", text: r.reply }]);
  };
  if (!open)
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          right: 20,
          bottom: 20,
          zIndex: 50,
          background: "#14532D",
          color: "#fff",
          border: 0,
          padding: "14px 18px",
          borderRadius: 999,
          fontWeight: 700,
          boxShadow: "0 8px 24px rgba(0,0,0,.18)",
        }}
      >
        💬 WinterCare Assistant
      </button>
    );
  return (
    <div
      style={{
        position: "fixed",
        right: 20,
        bottom: 20,
        zIndex: 50,
        width: 340,
        maxWidth: "92vw",
        background: "#fff",
        border: "1px solid #E7E0D6",
        borderRadius: 12,
        boxShadow: "0 16px 40px rgba(0,0,0,.16)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: "#14532D",
          color: "#fff",
          padding: "12px 14px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <b>
          WinterCare Assistant • {lang === "te" ? "Telugu" : lang === "hi" ? "Hindi" : "English"}
        </b>
        <button
          onClick={() => setOpen(false)}
          style={{ background: "transparent", color: "#fff", border: 0, fontSize: 18 }}
        >
          ×
        </button>
      </div>
      <div
        style={{
          height: 260,
          overflowY: "auto",
          padding: 12,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {msgs.map((m, i) => (
          <div
            key={i}
            style={{
              alignSelf: m.from === "user" ? "flex-end" : "flex-start",
              background: m.from === "user" ? "#14532D" : "#FAF7F2",
              color: m.from === "user" ? "#fff" : "#1C1917",
              padding: "8px 10px",
              borderRadius: 10,
              maxWidth: "85%",
              fontSize: 13,
            }}
          >
            {m.text}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6, padding: 10, borderTop: "1px solid #E7E0D6" }}>
        <input
          value={inp}
          onChange={(e) => setInp(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask: shelter near KPHB? / WC-1042"
        />
        <button
          onClick={send}
          style={{
            background: "#EA580C",
            color: "#fff",
            border: 0,
            borderRadius: 8,
            padding: "0 14px",
          }}
        >
          Send
        </button>
      </div>
      <div style={{ padding: "0 10px 10px", display: "flex", gap: 6 }}>
        {["Find shelter near me", "How to report?", "Status WC-1042"].map((q) => (
          <button
            key={q}
            onClick={() => {
              setInp(q);
            }}
            style={{
              fontSize: 11,
              background: "#FAF7F2",
              border: "1px solid #E7E0D6",
              borderRadius: 20,
              padding: "5px 9px",
            }}
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
