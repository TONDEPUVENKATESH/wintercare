// ============================================
// WinterCare - language.js
// Sahay languages - welcome, chips, typing text
// ============================================

export const LANGS = {
  en: {
    label: "English",
    chips: ["🏠 Shelter near me", "🧣 Need blanket", "📍 Report someone", "🌡️ How cold tonight?"],
    typing: "Sahay is typing...",
    welcome:
      "Namaste! I'm Sahay. I can find shelter, report help, or check status. What do you need?",
  },
  hi: {
    label: "हिंदी",
    chips: [
      "🏠 Paas me shelter",
      "🧣 Kambal chahiye",
      "📍 Kisi ki madad report karein",
      "🌡️ Aaj kitni thand hai?",
    ],
    typing: "Sahay likh raha hai...",
    welcome:
      "नमस्ते! मैं सहाय हूँ. शेल्टर, रिपोर्ट, स्टेटस — क्या चाहिए?\n\nNamaste! Main Sahay hoon. Shelter, report ya status — kya chahiye?",
  },
  te: {
    label: "తెలుగు",
    chips: ["🏠 దగ్గరలో షెల్టర్", "🧣 బ్లాంకెట్ కావాలి", "📍 సహాయం రిపోర్ట్ చేయాలి", "🌡️ ఈరోజు చలి ఎంత?"],
    typing: "సహాయ్ టైప్ చేస్తోంది...",
    welcome:
      "నమస్తే! నేను సహాయ్. షెల్టర్, రిపోర్ట్, స్టేటస్ — ఏమి కావాలి?\n\nNamaste! Nenu Sahay. Shelter, report, status — emi kavali?",
  },
  ta: {
    label: "தமிழ்",
    chips: ["🏠 அருகில் shelter", "🧣 போர்வை வேண்டும்", "📍 உதவி தெரிவிக்க", "🌡️ இன்று குளிர் எவ்வளவு?"],
    typing: "Sahay type seigiraar...",
    welcome:
      "வணக்கம்! நான் சஹாய். தங்குமிடம், ரிப்போர்ட், ஸ்டேட்டஸ் — என்ன வேண்டும்?\n\nVanakkam! Naan Sahay. Shelter, report, status — enna venum?",
  },
  kn: {
    label: "ಕನ್ನಡ",
    chips: ["🏠 ಹತ್ತಿರ shelter", "🧣 ಕಂಬಳಿ ಬೇಕು", "📍 ಸಹಾಯ ವರದಿ ಮಾಡಿ", "🌡️ ಇಂದು ಚಳಿ ಎಷ್ಟು?"],
    typing: "Sahay type madthiddare...",
    welcome:
      "ನಮಸ್ತೆ! ನಾನು ಸಹಾಯ್. ಶೆಲ್ಟರ್, ವರದಿ, ಸ್ಥಿತಿ — ಏನು ಬೇಕು?\n\nNamaste! Naanu Sahay. Shelter, report, status — enu beku?",
  },
  ml: {
    label: "മലയാളം",
    chips: ["🏠 അടുത്ത shelter", "🧣 പുതപ്പ് വേണം", "📍 സഹായം റിപ്പോർട്ട് ചെയ്യുക", "🌡️ ഇന്ന് തണുപ്പ് എത്ര?"],
    typing: "Sahay type cheyyunnu...",
    welcome:
      "നമസ്കാരം! ഞാൻ സഹായ്. ഷെൽട്ടർ, റിപ്പോർട്ട്, സ്റ്റാറ്റസ് — എന്താ വേണം?\n\nNamaskaram! Njan Sahay. Shelter, report, status — entha venam?",
  },
  bn: {
    label: "বাংলা",
    chips: ["🏠 কাছের shelter", "🧣 কম্বল চাই", "📍 সাহায্য রিপোর্ট করুন", "🌡️ আজ কত ঠান্ডা?"],
    typing: "Sahay likhchhe...",
    welcome:
      "নমস্কার! আমি সহায়। শেল্টার, রিপোর্ট, স্ট্যাটাস — কী চাই?\n\nNamaskar! Ami Sahay. Shelter, report, status — ki chai?",
  },
  mr: {
    label: "मराठी",
    chips: ["🏠 जवळ shelter", "🧣 ब्लँकेट हवं", "📍 मदत रिपोर्ट करा", "🌡️ आज किती थंडी?"],
    typing: "Sahay type karat aahe...",
    welcome:
      "नमस्ते! मी सहाय. शेल्टर, रिपोर्ट, स्टेटस — काय हवंय?\n\nNamaste! Mi Sahay. Shelter, report, status — kay havay?",
  },
};
export const userLang = new Map();

// ----- detectLang -----
export function detectLang(text = "") {
  const t = text || "";
  if (/[\u0C00-\u0C7F]/.test(t)) return "te";
  if (/[\u0900-\u097F]/.test(t)) return "hi";
  if (/[\u0B80-\u0BFF]/.test(t)) return "ta";
  if (/[\u0C80-\u0CFF]/.test(t)) return "kn";
  if (/[\u0D00-\u0D7F]/.test(t)) return "ml";
  if (/[\u0980-\u09FF]/.test(t)) return "bn";
  if (/[\u0A00-\u0A7F]/.test(t)) return "pa";
  const l = t.toLowerCase();
  if (
    /\b(naaku|naku|nenu|kavali|kaavali|ekkada|ikkada|akkada|undi|unna|unnanu|chali|daggaralo|enti|daggara|chey|cheppu|cheppandi|ivvandi|vachada|gurthu|duppat|kambali|annam|bhojanam|ela|enduku|evaru|meeru|memu|vallu|ayyindi|ledhu|ledu)\b/.test(
      l,
    )
  )
    return "te";
  if (/(mujhe|chahiye|paas|kahan|bhai|aadmi|buddha|thand|madad)/.test(l)) return "hi";
  if (/(enakku|venum|pakathil|saapadu|kedaikkuma)/.test(l)) return "ta";
  if (/(mala|pahije|kuthe|madat)/.test(l)) return "mr";
  if (/(amar|chai|kothay|khabar)/.test(l)) return "bn";
  if (/(beku|nange|elli)/.test(l)) return "kn";
  if (/(enikku|venam|evide)/.test(l)) return "ml";
  return "en";
}

// ----- translateMock -----
export function translateMock(text, toLang) {
  // Mock for Amazon Translate - deterministic, demo-safe. Prod: @aws-sdk/client-translate
  if (toLang === "en") return text;
  const map = {
    en: { blanket: "blanket", shelter: "shelter", medical: "medical" },
    te: { blanket: "blanket (బ్లాంకెట్)", shelter: "shelter (షెల్టర్)" },
  };
  return text;
}
