// ============================================
// WinterCare - LanguageSwitcher.jsx
// Language dropdown in navbar
// ============================================

import React from "react";


// ----- LanguageSwitcher -----
export default function LanguageSwitcher({ lang, setLang }) {
  return (
    <select className="lang-select" className="lang-select"
      value={lang}
      onChange={(e) => setLang(e.target.value)}
      style={{
        width: "170px",
        minWidth: "170px",
        maxWidth: "170px",
        boxSizing: "border-box",
        padding: "8px 10px",
        borderRadius: 8,
        flexShrink: 0,
        whiteSpace: "nowrap",
      }}
    >
      <option value="en">English</option>
      <option value="te">తెలుగు — Telugu</option>
      <option value="hi">हिन्दी — Hindi</option>
      <option value="ta">தமிழ் — Tamil</option>
      <option value="kn">ಕನ್ನಡ — Kannada</option>
      <option value="ml">മലയാളം — Malayalam</option>
      <option value="mr">मराठी — Marathi</option>
      <option value="bn">বাংলা — Bengali</option>
      <option value="ur">اردو — Urdu</option>
    </select>
  );
}
