
import React from 'react';
export default function LanguageSwitcher({lang,setLang}){ return <select value={lang} onChange={e=>setLang(e.target.value)} style={{width:'auto',padding:'8px 10px',borderRadius:8}}><option value="en">English</option><option value="te">తెలుగు — Telugu</option><option value="hi">हिन्दी — Hindi</option></select> }
