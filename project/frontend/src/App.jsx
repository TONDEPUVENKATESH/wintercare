// ============================================
// WinterCare - App.jsx
// WinterCare main app - all pages: Home, Report, Shelters, Dashboard, AWS Proof, Team
// ============================================

import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import SahayChat from "./components/SahayChat.jsx";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import translations from "./translations.js";
const LangCtx = React.createContext({ lang: "en", setLang: () => {} });
const t = (lang, key) => translations[lang]?.[key] || translations.en[key] || key;
const API = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const api = async (p, o) => {
  const r = await fetch(API + p, o);
  return r.json();
};
const icon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
const statusColors = {
  New: "#dc2626",
  Claimed: "#f97316",
  "Help On Way": "#2563eb",
  Resolved: "#16a34a",
};

const reportIcon = (status) =>
  L.divIcon({
    className: "",
    html: `<div style="
    width: 18px;
    height: 18px;
    background: ${statusColors[status] || "#64748b"};
    border: 3px solid white;
    border-radius: 50%;
    box-shadow: 0 1px 5px #555;
  "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
const NEEDS = [
  ["Blanket", "🧣", "Warm blanket tonight"],
  ["Food", "🍲", "Hot meal nearby"],
  ["Shelter", "🏠", "Safe place to sleep"],
  ["Medical", "🩺", "Doctor / ambulance"],
];
const PHOTOS = [
  "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=900&q=80",
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&q=80",
  "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=900&q=80",
  "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=900&q=80",
  "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=900&q=80",
  "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=900&q=80",
  "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=900&q=80",
  "https://images.unsplash.com/photo-1524069290683-0457abfe42c3?w=900&q=80",
  "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=900&q=80",
  "https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=900&q=80",
  "https://images.unsplash.com/photo-1594708767771-a7502209ff51?w=900&q=80",
  "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=900&q=80",
];
const photoFor = (s) =>
  PHOTOS[
    Math.abs([...String(s.id || s.name)].reduce((a, c) => a + c.charCodeAt(0), 0)) % PHOTOS.length
  ];

// ----- ago -----
function ago(d) {
  const s = (Date.now() - new Date(d)) / 1000;
  if (s < 3600) return Math.max(1, Math.round(s / 60)) + " mins ago";
  if (s < 86400) return Math.round(s / 3600) + " hrs ago";
  if (s < 172800) return "Yesterday";
  return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

// ----- Top -----
function Top() {
  const loc = useLocation();
  const { lang, setLang } = React.useContext(LangCtx);
  const [theme, setTheme] = useState(() => localStorage.getItem("wc-theme") || "light");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("wc-theme", theme);
  }, [theme]);
  const on = (p) => (loc.pathname === p ? "nav-on" : "");
  return (
    <>
      <div className="alert-strip">
        🌡️ Cold wave tonight — KPHB 11°C • Delhi 9°C • Vijayawada 14°C &nbsp;•&nbsp;{" "}
        <Link to="/shelters">Find a warm place →</Link>
      </div>
      <header className="top">
        <Link className="logo" to="/" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>
          Winter<span>Care</span>
        </Link>
        <nav className="nav">
          <Link className={on("/report")} to="/report">
            {t(lang, "reportHelp")}
          </Link>
          <Link className={on("/shelters")} to="/shelters">
            {t(lang, "findShelter")}
          </Link>
          <Link className={on("/dashboard")} to="/dashboard">
            {t(lang, "dashboard")}
          </Link>
          <Link className={on("/aws-proof")} to="/aws-proof">
            {t(lang, "awsProof")}
          </Link>
        </nav>
        <div className="row">
          <LanguageSwitcher lang={lang} setLang={setLang} />
          <button
            className="theme-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
          <Link className="btn btn-orange" to="/report">
            {t(lang, "reportSomeone")}
          </Link>
        </div>
      </header>
    </>
  );
}

// ----- Foot -----
function Foot() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <Link className="logo" to="/" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>
            Winter<span>Care</span>
          </Link>
          <p>Winter help, in your language, in 30 seconds.</p>
        </div>
        <div>
          <b>Help</b>
          <Link to="/report">Report help</Link>
          <Link to="/shelters">Find shelter</Link>
          <Link to="/dashboard">NGO login</Link>
        </div>
        <div>
          <b>Cities</b>
          <Link to="/shelters?city=Hyderabad">Hyderabad</Link>
          <Link to="/shelters?city=Vijayawada">Vijayawada</Link>
          <Link to="/shelters?city=Delhi">Delhi</Link>
        </div>
        <div>
          <b>Emergency</b>
          <a href="tel:108">Ambulance: 108</a>
          <a href="tel:112">Emergency: 112</a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(new Event("open-sahay"));
            }}
          >
            Sahay: chat below ↓
          </a>
        </div>
      </div>
      <div className="foot-base">
        Winter Hacks 2026 • <Link to="/team">Team Quantum X</Link> •{" "}
        <Link to="/aws-proof">Built on AWS</Link>
      </div>
    </footer>
  );
}

// ----- Beds -----
function Beds({ s }) {
  const left = s.capacity - s.filled,
    pct = Math.round((s.filled / s.capacity) * 100);
  return (
    <>
      <div className="beds-row">
        <b>{left} places left</b>
        <small>
          {s.filled}/{s.capacity} filled
        </small>
      </div>
      <div className="bar">
        <div style={{ width: pct + "%", background: left <= 5 ? "#EA580C" : "#14532D" }} />
      </div>
    </>
  );
}

// ----- Home -----
function Home() {
  const { lang } = React.useContext(LangCtx);
  const [s, setS] = useState({});
  const [reps, setR] = useState([]);
  const [sh, setSh] = useState([]);
  useEffect(() => {
    api("/stats")
      .then(setS)
      .catch(() => {});
    api("/reports")
      .then((d) => setR(d.slice(0, 5)))
      .catch(() => {});
    api("/shelters")
      .then((d) => setSh(d.slice(0, 3)))
      .catch(() => {});
  }, []);
  return (
    <>
      <Top />
      <div className="wrap">
        <section className="hero">
          <div>
            <p className="eyebrow">WINTER HACKS • <Link to="/shelters?city=Hyderabad">HYDERABAD</Link> • <Link to="/shelters?city=Vijayawada">VIJAYAWADA</Link> • <Link to="/shelters?city=Delhi">DELHI</Link></p>
            <h1 className="serif hero-title">
              {lang === "en" ? (
                <>
                  Someone near you
                  <br />
                  is cold tonight. You
                  <br />
                  can help in 30
                  <br />
                  seconds.
                </>
              ) : (
                t(lang, "heroTitle")
              )}
            </h1>
            <p className="hero-sub">{t(lang, "heroDesc")}</p>
            <div className="row">
              <Link className="btn btn-orange btn-lg" to="/report">
                {t(lang, "reportNeeded")}
              </Link>
              <Link className="btn btn-ghost btn-lg" to="/shelters">
                {t(lang, "findNearMe")}
              </Link>
            </div>
            <p className="note">
              ✓ {t(lang, "noLogin")} &nbsp;•&nbsp; తెలుగు • हिन्दी • தமிழ் • ಕನ್ನಡ • മലയാളം • मराठी •
              বাংলা • اردو
            </p>
          </div>
          <div className="hero-card spotlight" onMouseMove={(e)=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--x",((e.clientX-r.left)/r.width*100)+"%");e.currentTarget.style.setProperty("--y",((e.clientY-r.top)/r.height*100)+"%");}}>
            <img
              src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=900&q=80"
              alt="Volunteer giving help"
            />
            <div className="hero-live">
              <span className="dot" /> LIVE &nbsp;<b>3 blankets left at KPHB shelter.</b> Reported
              12 mins ago near Metro Pillar 742. Volunteer on the way.
            </div>
          </div>
        </section>
        <section className="grid4">
          <div className="card stat">
            <div className="kpi">{s.reportsToday ?? "—"}</div>
            <b>{t(lang, "reportsToday")}</b>
            <small>Across 3 cities</small>
          </div>
          <div className="card stat">
            <div className="kpi">{s.resolved ?? "—"}</div>
            <b>{t(lang, "peopleHelped")}</b>
            <small>Resolved by NGOs</small>
          </div>
          <div className="card stat">
            <div className="kpi">{s.sheltersOpen ?? "—"}</div>
            <b>{t(lang, "sheltersOpen")}</b>
            <small>Blankets, food & beds</small>
          </div>
          <div className="card stat">
            <div className="kpi">{s.activeVolunteers ?? "—"}</div>
            <b>Active volunteers</b>
            <small>Ready to respond</small>
          </div>
        </section>
        <h2 className="serif sec">What do they need?</h2>
        <section className="grid4">
          {NEEDS.map(([n, ic, d]) => (
            <Link key={n} to={"/report?need=" + n} className="card need-card">
              <div className="need-ic">{ic}</div>
              <b>{n}</b>
              <small>{d}</small>
              <span className="need-go">Report →</span>
            </Link>
          ))}
        </section>
        <h2 className="serif sec">How it works</h2>
        <section className="grid3">
          {[
            ["1", "You report", "30 seconds. Location + need. No login."],
            ["2", "NGO gets alert", "Nearby NGO sees it on dashboard + SNS alert."],
            ["3", "Help reaches", "Volunteer claims, reaches, marks resolved."],
          ].map(([n, t, d]) => (
            <div key={n} className="card step">
              <div className="step-n">{n}</div>
              <b>{t}</b>
              <p>{d}</p>
            </div>
          ))}
        </section>
        <div className="sec-head">
          <h2 className="serif">{t(lang, "latestReports")}</h2>
          <Link className="btn btn-ghost" to="/dashboard">
            {t(lang, "openDashboard")}
          </Link>
        </div>
        <div className="card list-card">
          {reps.map((r) => (
            <Link key={r.id} to="/dashboard" className="list-row">
              <div>
                <b>{r.id}</b> • {r.person}
                <br />
                <small>
                  {r.location} • {r.need} • {r.city} • {ago(r.createdAt)}
                </small>
              </div>
              <span className={"pill " + r.status}>{r.status}</span>
            </Link>
          ))}
        </div>
        <div className="sec-head">
          <h2 className="serif">Shelters open tonight</h2>
          <Link className="btn btn-ghost" to="/shelters">
            {t(lang, "seeShelters")}
          </Link>
        </div>
        <section className="grid3">
          {sh.map((x) => (
            <div key={x.id} className="card shelter-card">
              <a
                className="shelter-img"
                target="_blank"
                rel="noreferrer"
                href={"https://www.google.com/maps/dir/?api=1&destination=" + x.lat + "," + x.lng}
              >
                <img src={photoFor(x)} alt="" />
                <span>📍 View location</span>
              </a>
              <h3>{x.name}</h3>
              <p>
                {x.address}
                <br />
                <small>
                  {x.timings} • {x.city}
                </small>
              </p>
              <Beds s={x} />
              <div className="row">
                <a className="btn" href={"tel:" + x.phone}>
                  📞 Call
                </a>
                <a
                  className="btn btn-ghost"
                  target="_blank"
                  rel="noreferrer"
                  href={"https://www.google.com/maps/dir/?api=1&destination=" + x.lat + "," + x.lng}
                >
                  Directions →
                </a>
              </div>
            </div>
          ))}
        </section>

        <h2 className="serif sec">We are live in 3 cities</h2>
        <section className="grid3">
          {[
            [
              "Hyderabad",
              "KPHB • Ameerpet • Madhapur",
              "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=900&q=80",
            ],
            [
              "Vijayawada",
              "Benz Circle • Governorpet",
              "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=900&q=80",
            ],
            [
              "Delhi",
              "Paharganj • Kashmere Gate",
              "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=900&q=80",
            ],
          ].map(([c, a, img]) => (
            <Link key={c} to="/shelters" className="city-card">
              <img src={img} alt={c} />
              <div className="city-info">
                <b>{c}</b>
                <small>{a}</small>
                <span>See shelters →</span>
              </div>
            </Link>
          ))}
        </section>
        <section className="cta-band">
          <div>
            <h2 className="serif">See someone cold tonight?</h2>
            <p>One report. 30 seconds. A volunteer reaches them.</p>
          </div>
          <Link className="btn btn-orange btn-lg" to="/report">
            Report help needed →
          </Link>
        </section>
      </div>
      <Foot />
    </>
  );
}

// ----- Report -----
function Report() {
  const nav = useNavigate();
  const loc = useLocation();
  const qNeed = new URLSearchParams(loc.search).get("need") || "Blanket";
  const [f, setF] = useState({
    person: "",
    location: "KPHB Colony, near Metro Pillar 742",
    city: "Hyderabad",
    need: qNeed,
    urgency: "High",
    notes: "",
  });
  const [done, setDone] = useState(null);
  const [busy, setBusy] = useState(false);
  const [gpsMsg, setGps] = useState("");
  const useGps = () => {
    if (!navigator.geolocation) {
      setGps("GPS not supported");
      return;
    }
    setGps("📍 Location teeskuntunna...");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const la = +p.coords.latitude.toFixed(6),
          ln = +p.coords.longitude.toFixed(6);
        setF((v) => ({ ...v, lat: la, lng: ln, location: "GPS: " + la + ", " + ln }));
        setGps("✅ Accurate location set: " + la + ", " + ln);
      },
      () => setGps("⚠ Location permission ivvandi"),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await api("/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, lat: f.lat || 17.493, lng: f.lng || 78.391 }),
      });
      setDone(r);
    } catch {
      alert("Backend not running. Start: cd project/backend && npm run dev");
    }
    setBusy(false);
  };
  if (done)
    return (
      <>
        <Top />
        <div className="wrap">
          <div className="card success">
            <div className="success-ic">✓</div>
            <h2 className="serif">Thank you. Report {done.id} is live.</h2>
            <p>An NGO near {done.city} has been alerted. A volunteer will claim it shortly.</p>
            <div className="track">
              <span className="on">New</span>→<span>Claimed</span>→<span>Help On Way</span>→
              <span>Resolved</span>
            </div>
            <div className="row">
              <button className="btn" onClick={() => nav("/dashboard")}>
                Track on dashboard →
              </button>
              <button className="btn btn-ghost" onClick={() => setDone(null)}>
                Report another
              </button>
            </div>
          </div>
        </div>
        <Foot />
      </>
    );
  return (
    <>
      <Top />
      <div className="wrap">
        <h1 className="serif">Report someone who needs help</h1>
        <p className="hero-sub">Takes about 30 seconds. No login needed.</p>
        <form className="card form-card" onSubmit={submit}>
          <label>What do they need most?</label>
          <div className="chips">
            {NEEDS.map(([n, ic]) => (
              <button
                type="button"
                key={n}
                className={"chip" + (f.need === n ? " chip-on" : "")}
                onClick={() => setF({ ...f, need: n })}
              >
                {ic} {n}
              </button>
            ))}
          </div>
          <label>Who needs help?</label>
          <input
            value={f.person}
            onChange={(e) => setF({ ...f, person: e.target.value })}
            placeholder="e.g. Elderly man near footpath, approx 60 yrs"
          />
          <label>Where? Be specific</label>
          <input
            value={f.location}
            onChange={(e) => setF({ ...f, location: e.target.value })}
            required
          />
          <div className="row" style={{ margin: "8px 0" }}>
            <button type="button" className="btn btn-ghost" onClick={useGps}>
              📍 Use my accurate GPS location
            </button>
            {gpsMsg && <small>{gpsMsg}</small>}
          </div>
          <label>City</label>
          <div className="chips">
            {["Hyderabad", "Vijayawada", "Delhi"].map((c) => (
              <button
                type="button"
                key={c}
                className={"chip" + (f.city === c ? " chip-on" : "")}
                onClick={() => setF({ ...f, city: c })}
              >
                {c}
              </button>
            ))}
          </div>
          <label>Urgency</label>
          <div className="chips">
            {["Urgent", "High", "Medium"].map((u) => (
              <button
                type="button"
                key={u}
                className={"chip" + (f.urgency === u ? " chip-on" : "")}
                onClick={() => setF({ ...f, urgency: u })}
              >
                {u === "Urgent" ? "🔴" : u === "High" ? "🟠" : "🟡"} {u}
              </button>
            ))}
          </div>
          <label>Notes</label>
          <textarea
            rows="3"
            value={f.notes}
            onChange={(e) => setF({ ...f, notes: e.target.value })}
            placeholder="What did you see? Shivering, injured, alone?"
          />
          <button className="btn btn-orange btn-lg" disabled={busy}>
            {busy ? "Sending…" : "Submit report — alert nearby NGOs"}
          </button>
          <small>Photo upload goes to S3 in production. Your phone is never shown publicly.</small>
        </form>
      </div>
      <Foot />
    </>
  );
}

// ----- Shelters -----
function Shelters() {
  const [list, setL] = useState([]);
  const [city, setCity] = useState(() => new URLSearchParams(location.search).get("city") || "All");
  const [type, setType] = useState("All");
  const [q, setQ] = useState("");
  const [pos, setPos] = useState(null);
  const distKm = (s) =>
    pos ? Math.round(Math.hypot(s.lat - pos[0], s.lng - pos[1]) * 111 * 10) / 10 : null;
  const nearMe = () =>
    navigator.geolocation?.getCurrentPosition(
      (p) => setPos([p.coords.latitude, p.coords.longitude]),
      () => alert("Location permission ivvandi / Please allow location. Phone lo http aithe popup radu, localhost leda https lo try cheyyandi."),
      { enableHighAccuracy: true },
    );
  useEffect(() => {
    api("/shelters")
      .then(setL)
      .catch(() => {});
  }, []);
  const filt = list
    .filter(
      (s) =>
        (city === "All" || s.city === city) &&
        (type === "All" || s.type === type) &&
        (s.name + s.address).toLowerCase().includes(q.toLowerCase()),
    )
    .sort((a, b) =>
      pos ? distKm(a) - distKm(b) : b.capacity - b.filled - (a.capacity - a.filled),
    );
  return (
    <>
      <Top />
      <div className="wrap">
        <h1 className="serif">Find a shelter, blanket or warm meal</h1>
        <input
          className="search"
          placeholder="🔍 Search area or shelter name… e.g. KPHB, Paharganj"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="chips" style={{ marginTop: 14 }}>
          {["All", "Hyderabad", "Vijayawada", "Delhi"].map((c) => (
            <button
              key={c}
              className={"chip" + (city === c ? " chip-on" : "")}
              onClick={() => setCity(c)}
            >
              {c}
            </button>
          ))}
          {["All", "Shelter", "Blanket Drive", "Warm Food"].map((t) => (
            <button
              key={t}
              className={"chip" + (type === t ? " chip-on" : "")}
              onClick={() => setType(t)}
            >
              {t}
            </button>
          ))}
          <button className="chip" style={{background:"#EA580C",color:"#fff",fontWeight:800}} onClick={nearMe}>📍 Near me — nearest first</button>
        </div>
        <p>
          <small>
            {filt.length} places • {pos ? "sorted by nearest to you" : "sorted by most places left"}
          </small>
        </p>
        {pos && <p><small>✅ Location set, nearest first</small></p>}
        <div className="grid3">
          {filt.map((s) => (
            <div key={s.id} className="card shelter-card">
              <a
                className="shelter-img"
                target="_blank"
                rel="noreferrer"
                href={"https://www.google.com/maps/dir/?api=1&destination=" + s.lat + "," + s.lng}
              >
                <img src={photoFor(s)} alt="" />
                <span>📍 View location</span>
              </a>
              <h3>{s.name}</h3>
              <p>
                {s.address}
                <br />
                <small>
                  {s.type} • {s.timings} • {s.phone}
                  {pos ? " • 📍 " + distKm(s) + " km away" : ""}
                </small>
              </p>
              <Beds s={s} />
              <div className="row">
                <a className="btn" href={"tel:" + s.phone}>
                  📞 Call
                </a>
                <a
                  className="btn btn-ghost"
                  target="_blank"
                  rel="noreferrer"
                  href={"https://www.google.com/maps/dir/?api=1&destination=" + s.lat + "," + s.lng}
                >
                  Directions →
                </a>
                <button className="btn btn-ghost" onClick={()=>{const u="https://www.google.com/maps/dir/?api=1&destination="+s.lat+","+s.lng; if(navigator.share) navigator.share({title:s.name,text:s.name+" - "+s.address,url:u}); else {navigator.clipboard?.writeText(u); alert("Location link copied");}}}>Share</button>
              </div>
            </div>
          ))}
        </div>
        {filt.length === 0 && (
          <div className="card">No places match. <button className="btn" onClick={()=>{setQ("");setCity("All");setType("All");}}>Clear filters</button></div>
        )}
        <div className="card" style={{ marginTop: 20 }}>
          <h3>Map</h3>
          <div className="map">
            <MapContainer
              center={[17.493, 78.391]}
              zoom={12}
              scrollWheelZoom={false}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {filt
                .filter((s) => Number.isFinite(Number(s.lat)) && Number.isFinite(Number(s.lng)))
                .map((s) => (
                  <Marker key={s.id} position={[Number(s.lat), Number(s.lng)]} icon={icon}>
                    <Popup>
                      <strong>{s.name}</strong>
                      <br />
                      {s.address}
                      <br />
                      {s.capacity - s.filled} beds available / {s.capacity} total
                    </Popup>
                  </Marker>
                ))}
            </MapContainer>
          </div>
        </div>
      </div>
      <Foot />
    </>
  );
}

// ----- Dashboard -----
function Dashboard() {
  const [list, setL] = useState([]);
  const [q, setQ] = useState("");
  const [status, setSt] = useState("");
  const [need, setNeed] = useState("");
  const [city, setCity] = useState("");
  const [sh, setSh] = useState([]);
  const [urgentFirst, setUF] = useState(true);
  const [sel, setSel] = useState(null);
  const [user, setU] = useState(null);
  const [email, setE] = useState("ngo@wintercare.in");
  const [pw, setPw] = useState("demo123");
  const load = () => {
    api("/reports")
      .then(setL)
      .catch(() => {});
    api("/shelters")
      .then((d) => setSh(Array.isArray(d) ? d : d.shelters || []))
      .catch(() => {});
  };
  useEffect(() => {
    load();
    const i = setInterval(load, 30000);
    return () => clearInterval(i);
  }, []);
  const claimOnly = async (id) => {
    await api("/reports/" + id + "/claim", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ngo: "Hope Foundation" }),
    });
    load();
  };
  const login = async (e) => {
    e.preventDefault();
    const r = await api("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: pw }),
    });
    if (r.ok) setU(r.user);
    else alert(r.error || "Login failed");
  };
  const act = async (id, action) => {
    if (action === "claim")
      await api("/reports/" + id + "/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ngo: "Hope Foundation" }),
      });
    else
      await api("/reports/" + id + "/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: action }),
      });
    load();
    const d = await api("/reports/" + id);
    setSel(d);
  };
  if (!user)
    return (
      <>
        <Top />
        <div className="login-wrap">
          <div className="card form-card login-card">
            <div className="login-ic">🤝</div>
            <h2 className="serif">NGO / Volunteer login</h2>
            <p>
              Demo login is pre-filled. Citizens do <b>not</b> need to login to report.
            </p>
            <form onSubmit={login}>
              <label>Email</label>
              <input value={email} onChange={(e) => setE(e.target.value)} />
              <label>Password</label>
              <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} />
              <button className="btn btn-lg" style={{ marginTop: 16 }}>
                Login as NGO
              </button>
            </form>
            <small>ngo@wintercare.in / demo123 • In production: AWS Cognito</small>
          </div>
        </div>
        <Foot />
      </>
    );
  if (sel)
    return (
      <div className="layout">
        <aside className="side">
          <Link className="logo" to="/" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>
            Winter<span>Care</span>
          </Link>
          <p>
            <small>Hope Foundation • Hyderabad</small>
          </p>
          <button className="side-link" onClick={() => setSel(null)}>
            ← Back to reports
          </button>
          <Link to="/shelters">🏠 Shelters</Link>
          <Link to="/aws-proof">☁ AWS Proof</Link>
          <button
            className="btn btn-ghost"
            onClick={() => {
              setSel(null);
              setU(null);
            }}
          >
            Logout
          </button>
        </aside>
        <main className="main">
          <button className="btn btn-ghost" onClick={() => setSel(null)}>
            ← Back
          </button>
          <div className="card detail">
            <h2 className="serif">
              {sel.id} — {sel.person}
            </h2>
            <p>
              {sel.location} • {sel.city} • {sel.need} • {sel.urgency} •{" "}
              <span className={"pill " + sel.status}>{sel.status}</span>
            </p>
            {sel.photo && <img src={sel.photo} alt="" className="detail-img" />}
            <p>
              <b>Timeline:</b>{" "}
              {[...new Map((sel.timeline || []).map((t) => [t.status, t])).values()]
                .map((t) => t.status + " — " + ago(t.at))
                .join(" → ")}
            </p>
            <div className="row">
              <button className="btn" onClick={() => act(sel.id, "claim")}>
                Claim report
              </button>
              <button className="btn btn-ghost" onClick={() => act(sel.id, "Help On Way")}>
                Mark Help On Way
              </button>
              <button className="btn btn-orange" onClick={() => act(sel.id, "Resolved")}>
                Mark Resolved ✓
              </button>
              <a
                className="btn btn-ghost"
                target="_blank"
                rel="noreferrer"
                href={
                  "https://www.google.com/maps/dir/?api=1&destination=" + sel.lat + "," + sel.lng
                }
              >
                📍 Directions
              </a>
            </div>
            <small>Status updates save live.</small>
          </div>
        </main>
      </div>
    );
  const rank = { Urgent: 0, High: 1, Medium: 2 };
  let filt = list.filter(
    (r) =>
      (!status || r.status === status) &&
      (!need || r.need === need) &&
      (!city || r.city === city) &&
      (r.location + r.id + r.need + r.person).toLowerCase().includes(q.toLowerCase()),
  );
  filt = [...filt].sort((a, b) =>
    urgentFirst
      ? (rank[a.urgency] ?? 3) - (rank[b.urgency] ?? 3) || b.createdAt.localeCompare(a.createdAt)
      : b.createdAt.localeCompare(a.createdAt),
  );
  const unclaimed = list.filter((r) => r.status === "New").length;
  return (
    <div className="layout">
      <aside className="side">
        <Link className="logo" to="/" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>
          Winter<span>Care</span>
        </Link>
        <p>
          <small>Hope Foundation • Hyderabad</small>
        </p>
        <button
          className="side-link active"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          📊 Overview
        </button>
        <button
          className="side-link"
          onClick={() => {
            setSt("");
            setNeed("");
            setQ("");
            document.getElementById("reports-table")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          📍 Reports ({list.length})
        </button>
        <Link to="/shelters">🏠 Shelters</Link>
        <Link to="/report">➕ New report</Link>
        <Link to="/aws-proof">☁️ AWS Proof</Link>
        <div className="side-alert">
          <b>👵 Elderly check-ins</b>
          <p>1 missed today — Lakshmi Amma, KPHB. Call family.</p>
        </div>
        <button className="btn btn-ghost" onClick={() => setU(null)}>
          Logout
        </button>
      </aside>
      <main className="main">
        <div className="sec-head">
          <div>
            <h2 className="serif" style={{ margin: 0 }}>
              Good evening, Meera
            </h2>
            <small>
              {list.length} total reports • {list.filter((r) => r.status === "Resolved").length}{" "}
              resolved • {unclaimed} unclaimed
            </small>
          </div>
          <div className="row">
            <button className="btn btn-ghost" onClick={load}>
              ↻ Refresh
            </button>
            <Link className="btn btn-orange" to="/report">
              + New report
            </Link>
          </div>
        </div>
        <div className="grid4">
          <button className="card stat click" onClick={() => setSt("")}>
            <div className="kpi">{list.length}</div>
            <b>Total reports</b>
            <small>Click: show all</small>
          </button>
          <button className="card stat click" onClick={() => setSt("Resolved")}>
            <div className="kpi">{list.filter((r) => r.status === "Resolved").length}</div>
            <b>Resolved</b>
            <small>Click: filter</small>
          </button>
          <button
            className="card stat click"
            onClick={() => {
              setSt("New");
              setUF(false);
            }}
          >
            <div className="kpi" style={{ color: "#EA580C" }}>
              {unclaimed}
            </div>
            <b>Unclaimed — act now</b>
            <small>Click: filter</small>
          </button>
          <Link className="card stat click" to="/shelters">
            <div className="kpi">{sh.length || 19}</div>
            <b>Shelters open</b>
            <small>Click: view</small>
          </Link>
        </div>
        <div className="card priority-card">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <b>🚨 Priority queue — urgent &amp; unclaimed</b>
            <small>Act on these first</small>
          </div>
          {list
            .filter((r) => r.status === "New" && (r.urgency === "Urgent" || r.urgency === "High"))
            .sort((a, b) => (rank[a.urgency] ?? 3) - (rank[b.urgency] ?? 3))
            .slice(0, 3)
            .map((r) => (
              <div key={r.id} className="priority-row">
                <div>
                  <b>
                    {r.id} • {r.person}
                  </b>
                  <br />
                  <small>
                    {r.location} • {r.city} • {r.need} • {ago(r.createdAt)}
                  </small>
                </div>
                <span className={"pill urg-" + r.urgency}>{r.urgency}</span>
                <button className="btn btn-orange" onClick={() => claimOnly(r.id)}>
                  Claim
                </button>
              </div>
            ))}
          {list.filter(
            (r) => r.status === "New" && (r.urgency === "Urgent" || r.urgency === "High"),
          ).length === 0 && <p>✅ No urgent unclaimed reports. Great work!</p>}
        </div>
        <div className="card dash-progress">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <b>🎯 Tonight progress</b>
            <small>
              {list.length
                ? Math.round(
                    (list.filter((r) => r.status === "Resolved").length / list.length) * 100,
                  )
                : 0}
              % resolved
            </small>
          </div>
          <div className="progress">
            <span
              style={{
                width:
                  (list.length
                    ? (list.filter((r) => r.status === "Resolved").length / list.length) * 100
                    : 0) + "%",
              }}
            />
          </div>
          <div className="row" style={{ flexWrap: "wrap" }}>
            {["Blanket", "Food", "Shelter", "Medical"].map((n) => (
              <button key={n} className="chip" onClick={() => setNeed(need === n ? "" : n)}>
                {n}: {list.filter((r) => r.need === n).length}
              </button>
            ))}
          </div>
        </div>
        <div className="filters">
          <input
            placeholder="🔍 Search ID, person, location, need…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select value={status} onChange={(e) => setSt(e.target.value)}>
            <option value="">All statuses</option>
            <option>New</option>
            <option>Claimed</option>
            <option>Help On Way</option>
            <option>Resolved</option>
          </select>
          <select value={need} onChange={(e) => setNeed(e.target.value)}>
            <option value="">All needs</option>
            <option>Blanket</option>
            <option>Food</option>
            <option>Shelter</option>
            <option>Medical</option>
          </select>
          <button
            className={"chip" + (urgentFirst ? " chip-on" : "")}
            onClick={() => setUF(!urgentFirst)}
          >
            🔴 Urgent first
          </button>
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">All cities</option>
            <option>Hyderabad</option>
            <option>Vijayawada</option>
            <option>Delhi</option>
          </select>
          <span className="chip">{filt.length} shown</span>
        </div>
        <div className="card table-card" id="reports-table">
          <div className="card" style={{ marginBottom: 20 }}>
            <h3>Emergency Report Map</h3>

            <div className="map">
              <MapContainer
                center={[17.493, 78.391]}
                zoom={11}
                scrollWheelZoom={false}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                {list
                  .filter((r) => Number.isFinite(Number(r.lat)) && Number.isFinite(Number(r.lng)))
                  .map((r) => (
                    <Marker
                      key={r.id}
                      position={[Number(r.lat), Number(r.lng)]}
                      icon={reportIcon(r.status)}
                    >
                      <Popup>
                        <strong>
                          {r.id} — {r.person}
                        </strong>
                        <br />
                        {r.location}
                        <br />
                        Need: {r.need}
                        <br />
                        Urgency: {r.urgency}
                        <br />
                        Status: {r.status}
                      </Popup>
                    </Marker>
                  ))}
              </MapContainer>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Report</th>
                <th>Need</th>
                <th>Urgency</th>
                <th>Status</th>
                <th>NGO</th>
                <th>Time</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filt.map((r) => (
                <tr key={r.id} onClick={() => setSel(r)} className="click-row">
                  <td>
                    <b>{r.id}</b>
                    <br />
                    {r.person}
                    <br />
                    <small>
                      {r.location} • {r.city}
                    </small>
                  </td>
                  <td>{r.need}</td>
                  <td>
                    <span className={"pill urg-" + r.urgency}>{r.urgency}</span>
                  </td>
                  <td>
                    <span className={"pill st-" + r.status.replaceAll(" ", "-")}>{r.status}</span>
                  </td>
                  <td>{r.assignedTo}</td>
                  <td>{ago(r.createdAt)}</td>
                  <td>
                    <div className="row">
                      {r.status === "New" && (
                        <button
                          className="btn btn-orange"
                          onClick={(e) => {
                            e.stopPropagation();
                            claimOnly(r.id);
                          }}
                        >
                          Claim
                        </button>
                      )}
                      <button className="btn btn-ghost">Open →</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filt.length === 0 && <p style={{ padding: 16 }}>No reports match these filters.</p>}
        </div>
        {sel && (
          <div className="card detail" id="report-detail">
            <div className="sec-head">
              <h3 style={{ margin: 0 }}>
                {sel.id} — {sel.person}
              </h3>
              <button className="btn btn-ghost" onClick={() => setSel(null)}>
                ✕ Close
              </button>
            </div>
            <p>
              {sel.location} • {sel.city} • {sel.need} • {sel.urgency} •{" "}
              <span className={"pill " + sel.status}>{sel.status}</span>
            </p>
            {sel.photo && <img src={sel.photo} alt="" className="detail-img" />}
            <p>
              <b>Timeline:</b>{" "}
              {[...new Map((sel.timeline || []).map((t) => [t.status, t])).values()]
                .map((t) => t.status + " — " + ago(t.at))
                .join(" → ")}
            </p>
            <div className="row">
              <button className="btn" onClick={() => act(sel.id, "claim")}>
                Claim report
              </button>
              <button className="btn btn-ghost" onClick={() => act(sel.id, "Help On Way")}>
                Mark Help On Way
              </button>
              <button className="btn btn-orange" onClick={() => act(sel.id, "Resolved")}>
                Mark Resolved ✓
              </button>
            </div>
            <small>Status updates save live. Refresh shows the new status.</small>
          </div>
        )}
      </main>
    </div>
  );
}

// ----- AwsProof -----
function AwsProof() {
  const { lang } = React.useContext(LangCtx);
  const [svc, setSvc] = useState([]);
  const [h, setH] = useState(null);
  const [err, setErr] = useState("");
  const [at, setAt] = useState("");
  const [st, setSt] = useState({});
  const check = () => {
    setH(null);
    setErr("");
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 4000);
    fetch(API + "/health", { signal: ctl.signal })
      .then((r) => r.json())
      .then((d) => {
        clearTimeout(t);
        setH(d);
        setAt(new Date().toLocaleTimeString());
      })
      .catch(() => {
        clearTimeout(t);
        setErr("Backend offline — start: cd project/backend && npm run dev");
        setAt(new Date().toLocaleTimeString());
      });
  };
  useEffect(() => {
    check();
    fetch(API + "/aws-proof")
      .then((r) => r.json())
      .then((d) => setSvc(d.services || []))
      .catch(() => {});
    fetch(API + "/stats")
      .then((r) => r.json())
      .then(setSt)
      .catch(() => {});
  }, []);
  const rows = [
    ["🌐 Frontend", "S3 + CloudFront", "wintercare-frontend bucket, fast delivery in 3 cities"],
    ["⚡ Backend", "Lambda + API Gateway", "wintercare-api, report submit + dashboard actions"],
    ["🗄 Database", "DynamoDB", "Reports, Shelters, Users tables"],
    ["📸 Photos", "S3", "wintercare-report-photos, presigned upload"],
    ["📩 Alerts", "SNS", "wintercare-new-report-alerts to nearby NGOs"],
    ["🔐 NGO Login", "Cognito", "wintercare-ngo-pool, only verified NGOs"],
    ["🤖 Sahay AI", "Bedrock + Translate", "8 languages, sweet voice, same-language replies"],
    ["📍 Location", "GPS + Maps", "Accurate lat/lng, one-tap directions to shelter"],
  ];
  const flow = [
    "📱 Citizen report",
    "🌐 CloudFront",
    "⚡ API Gateway",
    "λ Lambda",
    "🗄 DynamoDB",
    "📩 SNS alert",
    "🏠 NGO dashboard",
    "✅ Resolved",
  ];
  return (
    <>
      <Top />
      <div className="wrap">
        <p className="eyebrow">WINTER HACKS • TEAM QUANTUM X</p>
        <h1 className="serif">AWS Proof — for judges</h1>
        <p className="hero-sub">
          Architecture ready for AWS deployment. Local demo runs the same flow on JSON fallback, so
          the demo never fails.
        </p>
        <div className="card aws-status">
          <div>
            <b>Backend status:</b>{" "}
            {h ? "✅ Live — " + (h.service || "wintercare-api") : err ? "⚠ " + err : "⏳ Checking…"}
            {at && (
              <>
                <br />
                <small>Last checked: {at}</small>
              </>
            )}
            {h && h.lastSnsAlert && (
              <>
                <br />
                <small>Last SNS alert: {h.lastSnsAlert.message}</small>
              </>
            )}
          </div>
          <button className="btn btn-ghost" onClick={check}>
            ↻ Refresh status
          </button>
        </div>
        <section className="grid3">
          {rows.map(([t, a2, d]) => (
            <div key={t} className="card aws-card">
              <b>{t}</b>
              <div className="aws-name">{a2}</div>
              <small>{d}</small>
              <span className="aws-tag">Architecture ready</span>
            </div>
          ))}
        </section>
        <div className="card" style={{ marginTop: 16 }}>
          <h3>How one report travels</h3>
          <div className="arch-flow">
            {flow.map((x, i) => (
              <span key={x}>
                <span className="arch-chip">{x}</span>
                {i < flow.length - 1 && <span className="arch-arrow">→</span>}
              </span>
            ))}
          </div>
          <p>
            <small>
              Report in 30 seconds → NGO alerted → volunteer claims → help reaches → resolved. Sahay
              helps in the citizen's own language at every step.
            </small>
          </p>
        </div>
        <h2 className="serif sec">Live demo numbers</h2>
        <section className="grid4">
          <div className="card stat">
            <div className="kpi">{st.reportsToday ?? "—"}</div>
            <b>{t(lang, "reportsToday")}</b>
            <small>Across 3 cities</small>
          </div>
          <div className="card stat">
            <div className="kpi">{st.resolved ?? "—"}</div>
            <b>{t(lang, "peopleHelped")}</b>
            <small>Resolved by NGOs</small>
          </div>
          <div className="card stat">
            <div className="kpi">{st.sheltersOpen ?? "—"}</div>
            <b>Shelters open</b>
            <small>Blankets, food & beds</small>
          </div>
          <div className="card stat">
            <div className="kpi">{st.activeVolunteers ?? "—"}</div>
            <b>Active volunteers</b>
            <small>Ready to respond</small>
          </div>
        </section>
        <h2 className="serif sec">Live service check</h2>
        <section className="grid3">
          {svc.map((s) => (
            <div key={s.name} className="card aws-card">
              <b>{s.name}</b>
              <small style={{ display: "block", marginTop: 6 }}>{s.sample}</small>
              <span
                className={
                  "aws-tag " +
                  (s.status === "Live"
                    ? "tag-live"
                    : s.status.includes("fallback")
                      ? "tag-fallback"
                      : "tag-ready")
                }
              >
                {s.status}
              </span>
            </div>
          ))}
        </section>
        {svc.length === 0 && <p>⏳ Checking services… backend start cheyandi.</p>}
        <div className="card" style={{ marginTop: 16 }}>
          <h3>Deployment checklist</h3>
          <ul className="aws-check">
            <li>
              ✅ <b>Done:</b> Full app working — Home, Report GPS, Shelters near-me, NGO Dashboard,
              Sahay 8 languages
            </li>
            <li>
              ✅ <b>Done:</b> Backend API + JSON fallback, demo never fails
            </li>
            <li>
              🟡 <b>Ready to deploy:</b> S3 + CloudFront frontend, Lambda + API Gateway backend
            </li>
            <li>
              🟡 <b>Ready to deploy:</b> DynamoDB tables, SNS alerts, Cognito NGO login, Bedrock
              Sahay
            </li>
            <li>
              ⏳ <b>Waiting:</b> AWS credits / workshop account from Winter Hacks organizers
            </li>
          </ul>
        </div>
        <h2 className="serif sec">Team Quantum X</h2>
        <section className="grid4">
          <div className="card aws-card">
            <b>Venkatesh</b>
            <div className="aws-name">Backend + AWS</div>
            <small>API, security, EC2/Lambda plan</small>
          </div>
          <div className="card aws-card">
            <b>Abhinav</b>
            <div className="aws-name">Frontend</div>
            <small>UI, S3 + CloudFront</small>
          </div>
          <div className="card aws-card">
            <b>Nagaraju</b>
            <div className="aws-name">Dashboard</div>
            <small>NGO dashboard, DynamoDB</small>
          </div>
          <div className="card aws-card">
            <b>Jayadhar</b>
            <div className="aws-name">Sahay + Docs</div>
            <small>SNS, Bedrock, documentation</small>
          </div>
        </section>
      </div>
      <Foot />
    </>
  );
}

// ----- ScrollTop -----
function ScrollTop() {
  const loc = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc.pathname]);
  return null;
}

// ----- Team -----
function Team() {
  const m = [
    ["Tondepu Venkatesh", "Team Lead", "Sahay Bot + Backend + 【entity-AWS¦canonical_name=AWS】", "venkatesh/backend", "TV", "Sahay multilingual bot, API, security, 【entity-AWS¦canonical_name=AWS】 proof"],
    ["Peddigari Abhinav", "Frontend", "Translations + Mobile", "abhinav/frontend", "PA", "Language switcher, mobile responsive, UI polish"],
    ["Pampari Nagaraju", "Dashboard", "NGO Dashboard + Maps", "nagaraju/dashboard", "PN", "NGO dashboard, shelter maps, claim flow"],
    ["Jayadhar", "Docs + Testing", "Documentation + QA", "jayadhar/docs-testing", "J", "Submission docs, testing, demo flow check"],
  ];
  return (
    <>
      <Top />
      <main className="wrap" style={{ paddingTop: 36, paddingBottom: 50 }}>
        <div className="team-hero"><p className="eyebrow">WINTER HACKS 2026 • <Link to="/shelters?city=Hyderabad">HYDERABAD</Link> • <Link to="/shelters?city=Vijayawada">VIJAYAWADA</Link> • <Link to="/shelters?city=Delhi">DELHI</Link></p>
        <h1 className="hero-title">Team Quantum X</h1>
        <p className="hero-sub">WinterCare — winter help, in your language, in 30 seconds. Four members, one goal: nobody sleeps cold tonight.</p></div>
        <div className="grid4" style={{ marginTop: 28 }}>
          {m.map((x) => (
            <div className="team-card" key={x[0]}>
              <div className="team-avatar">{x[4]}</div>
              <h3 style={{ margin: "4px 0" }}>{x[0]}</h3>
              <span className="team-role">{x[1]}</span>
              <p style={{ margin: "2px 0" }}>{x[2]}</p>
              <p style={{ fontSize: 13, opacity: 0.85 }}>{x[5]}</p>
              <span className="team-branch">{x[3]}</span>
            </div>
          ))}
        </div>
        
        <div className="grid4" style={{ marginTop: 28, textAlign: "center" }}>
          {[["4","Members"],["3","Cities"],["8","Languages"],["30 sec","Help flow"]].map((s)=>(
            <div className="card stat" key={s[1]}><div className="kpi">{s[0]}</div><b>{s[1]}</b></div>
          ))}
        </div>
        <h2 className="serif sec">What we built</h2>
        <div className="grid3">
          {[["Sahay Bot","Pure script + roman para, voice in/out, area memory, report create"],["Find Shelter","City filter, near-me, map, Call / Directions, beds left"],["NGO Dashboard","Claim, Help On Way, Resolved, reports and checkins"],["Report Help","Need + area validation, GPS, urgency, photo"],["Security","Headers, rate limit, XSS clean, env login, 0 audit issues"],["Built on 【entity-AWS¦canonical_name=AWS】","Bedrock, Translate, Polly, Location, SNS, DynamoDB plan"]].map((s)=>(
            <div className="card" key={s[0]}><b>{s[0]}</b><p style={{fontSize:13}}>{s[1]}</p></div>
          ))}
        </div>
        
        <h2 className="serif sec">Our superpowers</h2>
        <div className="grid4">
          {[["Tondepu Venkatesh","Sahay Bot + Backend",95,"API + Security",92],["Peddigari Abhinav","Frontend UI",90,"Translations",88],["Pampari Nagaraju","Dashboard",88,"Maps",85],["Jayadhar","Docs",86,"Testing",90]].map((s)=>(
            <div className="team-card" key={s[0]}><h3>{s[0]}</h3><small>{s[1]} {s[2]}%</small><div className="skill"><i style={{width:s[2]+"%"}}></i></div><small>{s[3]} {s[4]}%</small><div className="skill"><i style={{width:s[4]+"%"}}></i></div></div>
          ))}
        </div>
        <h2 className="serif sec">Tools we used</h2>
        <div className="grid4">
          {[["⚛️","React + Vite","Fast frontend"],["🟢","Node + Express","API backend"],["🤖","Sahay Bot","8 languages, voice"],["🗺️","Leaflet Maps","Shelters + directions"],["☁️","AWS","Bedrock to DynamoDB"],["🔒","Security","Headers, rate limit"],["🐙","GitHub","4 branches, team flow"],["📱","PWA","Install on phone"]].map((s)=>(
            <div className="tool-card" key={s[1]}><div>{s[0]}</div><b>{s[1]}</b><p style={{fontSize:13}}>{s[2]}</p></div>
          ))}
        </div>
        <div className="team-hero" style={{marginTop:28}}>
          <h1 style={{fontSize:34}}>Built in Winter Hacks 2026</h1>
          <p>19 shelters • 3 cities • 8 languages • NGO dashboard • Sahay voice bot • Security audit 0 issues. Team Quantum X, ready to demo.</p>
        </div>
        <h2 className="serif sec">Demo flow for judges</h2>
        <div className="card" style={{padding:20}}>
          <p><b>1.</b> Home, click Hyderabad / Vijayawada / Delhi</p>
          <p><b>2.</b> Sahay lo "naaku blanket kavali", area cheppandi, report create</p>
          <p><b>3.</b> NGO Dashboard login, Claim, Help On Way, Resolved</p>
          <p><b>4.</b> Shelters near-me, Call / Directions</p>
          <p><b>5.</b> 【entity-AWS¦canonical_name=AWS】 Proof page, services and team</p>
        </div>
        <h2 className="serif sec">Tech stack</h2>
        <div className="chips">{["React","Vite","Node","Express","Leaflet Maps","Web Speech","【entity-AWS¦canonical_name=AWS】 Bedrock","DynamoDB","SNS","S3 + CloudFront"].map((s)=>(<span className="chip" key={s}>{s}</span>))}</div>
<div className="row" style={{ marginTop: 28, justifyContent: "center" }}>
          <Link className="btn btn-orange btn-lg" to="/report">Report someone in need</Link>
          <Link className="btn btn-ghost btn-lg" to="/aws-proof">Built on AWS</Link>
          <a className="btn btn-ghost btn-lg" href="https://github.com/TONDEPUVENKATESH/wintercare" target="_blank" rel="noreferrer">GitHub Repo</a>
        </div>
      </main>
      <Foot />
    </>
  );
}

// ----- App -----
export default function App() {
  useEffect(() => {
    document.documentElement.dataset.theme = localStorage.getItem("wc-theme") || "light";
  }, []);
  const [lang, setLang] = useState(() => localStorage.getItem("wc-lang") || "en");
  useEffect(() => {
    localStorage.setItem("wc-lang", lang);
  }, [lang]);
  return (
    <LangCtx.Provider value={{ lang, setLang }}>
      <ScrollTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report" element={<Report />} />
        <Route path="/shelters" element={<Shelters />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/aws-proof" element={<AwsProof />} />
        <Route path="/team" element={<Team />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <button aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} style={{position:"fixed",left:16,bottom:16,zIndex:60,width:44,height:44,borderRadius:"50%",border:0,background:"#16324F",color:"#fff",fontWeight:800,cursor:"pointer"}}>↑</button><SahayChat/>
    </LangCtx.Provider>
  );
}
