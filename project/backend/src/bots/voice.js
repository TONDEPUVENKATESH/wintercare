// ============================================
// WinterCare - voice.js
// Voice bot helper
// ============================================

// Voice: Prod = Amazon Transcribe (te-IN, hi-IN, ta-IN, en-IN) + Polly. Demo fallback = Web Speech API on frontend.
// Server helpers: accept {audioText} (already transcribed by client) or {audioUrl} -> mock transcribe.

// ----- transcribeMock -----
export function transcribeMock(audioUrl = "", hintLang = "te") {
  if (!audioUrl) return "";
  const map = {
    te: "Naaku blanket kavali",
    hi: "Mujhe kambal chahiye",
    ta: "Enakku porvai venum",
    en: "I need a blanket near KPHB",
  };
  return map[hintLang] || map.en;
}

// ----- pollyVoiceFor -----
export function pollyVoiceFor(lang) {
  return (
    {
      en: "Joanna",
      hi: "Kajal",
      te: "Kajal",
      ta: "Kajal",
      kn: "Kajal",
      ml: "Kajal",
      bn: "Kajal",
      mr: "Kajal",
    }[lang] || "Joanna"
  );
}

// ----- speakText -----
export function speakText(text, lang) {
  return {
    text,
    lang,
    voice: pollyVoiceFor(lang),
    engine: process.env.AWS_ACCESS_KEY_ID ? "Amazon Polly" : "Web Speech API (fallback)",
    ssml: `<speak><lang xml:lang="${lang}">${text}</lang></speak>`,
  };
}
