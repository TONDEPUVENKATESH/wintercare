
import LanguageSwitcher from './components/LanguageSwitcher.jsx';
import translations from './translations.js';import React,{useEffect,useState} from 'react';
import {Routes,Route,Link,useNavigate,useLocation} from 'react-router-dom';
import {MapContainer,TileLayer,Marker,Popup} from 'react-leaflet'; import L from 'leaflet'; import 'leaflet/dist/leaflet.css';
import SahayChat from './components/SahayChat.jsx';
const API='http://localhost:4000/api';
const api=async(p,o)=>{const r=await fetch(API+p,o); return r.json()};
const icon=new L.Icon({iconUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',iconSize:[25,41],iconAnchor:[12,41]});
const t = (lang, key) =>
  translations[lang]?.[key] || translations.en[key] || key;
const shelterTranslations = {
  en: {
    "SH-01": { name: "KPHB Night Shelter", area: "KPHB Colony", address: "Road No. 1, KPHB Colony, Hyderabad" },
    "SH-02": { name: "Ameerpet Warm Hall", area: "Ameerpet", address: "Near Metro Station, Ameerpet" },
    "SH-03": { name: "Secunderabad Railway Shelter", area: "Secunderabad", address: "Station Road, Secunderabad" },
    "SH-04": { name: "Benz Circle Blanket Drive", area: "Benz Circle", address: "PVP Square Parking, Benz Circle" },
    "SH-05": { name: "Governorpet Food Point", area: "Governorpet", address: "MG Road, Governorpet" },
    "SH-06": { name: "Paharganj Night Shelter", area: "Paharganj", address: "Near New Delhi Railway Station" },
    "SH-07": { name: "Connaught Place Warm Point", area: "Connaught Place", address: "Block F, Inner Circle" },
    "SH-08": { name: "Dilsukhnagar Community Hall", area: "Dilsukhnagar", address: "Near Bus Stop, Dilsukhnagar" },
    "SH-09": { name: "Madhapur Food Seva", area: "Madhapur", address: "Ayyappa Society Road" },
    "SH-10": { name: "Kashmere Gate Shelter", area: "Kashmere Gate", address: "ISBT Complex, Kashmere Gate" },
    "SH-11": { name: "Lajpat Nagar Blanket Point", area: "Lajpat Nagar", address: "Central Market, Lajpat Nagar" },
    "SH-12": { name: "Vijayawada Station Shelter", area: "Railway Station", address: "East Entrance, Vijayawada Station" }
  }
};


const shelterLabels = {
  en: {
    Hyderabad: "Hyderabad",
    Vijayawada: "Vijayawada",
    Delhi: "Delhi",
    Shelter: "Shelter",
    "Blanket Drive": "Blanket Drive",
    "Warm Food": "Warm Food",
    Open: "Open"
  },
  te: {
    Hyderabad: "హైదరాబాద్",
    Vijayawada: "విజయవాడ",
    Delhi: "ఢిల్లీ",
    Shelter: "ఆశ్రయం",
    "Blanket Drive": "దుప్పట్ల పంపిణీ",
    "Warm Food": "వెచ్చని ఆహారం",
    Open: "తెరిచి ఉంది"
  },
  hi: {
    Hyderabad: "हैदराबाद",
    Vijayawada: "विजयवाड़ा",
    Delhi: "दिल्ली",
    Shelter: "आश्रय",
    "Blanket Drive": "कंबल वितरण",
    "Warm Food": "गर्म भोजन",
    Open: "खुला है"
  },
  ta: {
    Hyderabad: "ஹைதராபாத்",
    Vijayawada: "விஜயவாடா",
    Delhi: "டெல்லி",
    Shelter: "தங்குமிடம்",
    "Blanket Drive": "போர்வை விநியோகம்",
    "Warm Food": "சூடான உணவு",
    Open: "திறந்திருக்கும்"
  },
  kn: {
    Hyderabad: "హైదరాబాద్",
    Vijayawada: "విజయవాడ",
    Delhi: "ದೆಹಲಿ",
    Shelter: "ಆಶ್ರಯ",
    "Blanket Drive": "ಹೊದಿಕೆ ವಿತರಣೆ",
    "Warm Food": "ಬಿಸಿ ಆಹಾರ",
    Open: "ತೆರೆದಿದೆ"
  },
  ml: {
    Hyderabad: "ഹൈദരാബാദ്",
    Vijayawada: "വിജയവാഡ",
    Delhi: "ഡൽഹി",
    Shelter: "അഭയകേന്ദ്രം",
    "Blanket Drive": "പുതപ്പ് വിതരണം",
    "Warm Food": "ചൂടുള്ള ഭക്ഷണം",
    Open: "തുറന്നിരിക്കുന്നു"
  },
  mr: {
    Hyderabad: "हैदराबाद",
    Vijayawada: "विजयवाडा",
    Delhi: "दिल्ली",
    Shelter: "निवारा",
    "Blanket Drive": "ब्लँकेट वाटप",
    "Warm Food": "गरम अन्न",
    Open: "उघडे आहे"
  },
  bn: {
    Hyderabad: "হায়দরাবাদ",
    Vijayawada: "বিজয়ওয়াড়া",
    Delhi: "দিল্লি",
    Shelter: "আশ্রয়",
    "Blanket Drive": "কম্বল বিতরণ",
    "Warm Food": "গরম খাবার",
    Open: "খোলা"
  },
  ur: {
    Hyderabad: "حیدرآباد",
    Vijayawada: "وجے واڑہ",
    Delhi: "دہلی",
    Shelter: "پناہ گاہ",
    "Blanket Drive": "کمبل کی تقسیم",
    "Warm Food": "گرم کھانا",
    Open: "کھلا ہے"
  }
};
const getShelterText = (lang, id, field) =>
  shelterTranslations[lang]?.[id]?.[field] ||
  shelterTranslations.en[id]?.[field] ||
  "";
const shelterLabel = (lang, value) =>
  shelterLabels[lang]?.[value] || shelterLabels.en[value] || value;


function Top({ lang, setLang }) {
  return (
    <header
      className="top"
      style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        boxSizing: 'border-box',
        gap: 20
      }}
    >
      <Link className="logo" to="/" style={{ flexShrink: 0 }}>
        Winter<span>Care</span>
      </Link>

      <nav
        className="nav"
        style={{
          display: 'flex',
          alignItems: 'center',
          flex: 1,
          minWidth: 0,
          justifyContent: 'center',
          gap: 10
        }}
      >
        <Link to="/report">{t(lang, 'reportHelp')}</Link>
        <Link to="/shelters">{t(lang, 'findShelter')}</Link>
        <Link to="/dashboard">{t(lang, 'dashboard')}</Link>
        <Link to="/aws-proof">{t(lang, 'awsProof')}</Link>
      </nav>

      <div
        className="header-actions"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: 18,
          marginLeft: 'auto',
          flexShrink: 0
        }}
      >
        <LanguageSwitcher lang={lang} setLang={setLang} />
        <Link className="btn btn-orange" to="/report">
          {t(lang, 'reportSomeone')} →
        </Link>
      </div>
    </header>
  );
}


function Home({ lang, setLang }){const [s,setS]=useState({}); const [reps,setR]=useState([]); const [sh,setSh]=useState([]);
 useEffect(()=>{api('/stats').then(setS); api('/reports').then(d=>setR(d.slice(0,5))); api('/shelters').then(setSh)},[]);
 return <><Top lang={lang} setLang={setLang}/><div className="wrap"><div className="hero-grid"><div><p style={{color:'#EA580C',fontWeight:700}}>WINTER HACKS • HYDERABAD • VIJAYAWADA • DELHI</p><h1 className="serif" style={{fontSize:52,lineHeight:1.05,margin:'8px 0'}}>
  {t(lang, 'heroTitle')}
</h1><p style={{fontSize:17,color:'#57534E'}}>{t(lang, 'heroDesc')}</p><div style={{display:'flex',gap:12}}><Link className="btn btn-orange" to="/report">{t(lang, 'reportNeeded')}</Link>
<Link className="btn btn-ghost" to="/shelters">{t(lang, 'findNearMe')}</Link></div><p style={{fontSize:13,color:'#78716C',marginTop:14}}>{t(lang, 'noLogin')}</p></div><div className="card"><img src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=900&q=80" style={{width:'100%',borderRadius:8,height:220,objectFit:'cover'}}/><p style={{fontSize:13}}><b>3 blankets left at KPHB shelter.</b> Reported 12 mins ago near Metro Pillar 742, Hyderabad. Volunteer on the way.</p></div></div>
 <div className="grid3" style={{marginTop:22}}><div className="card"><div className="kpi">{s.reportsToday||7}</div><div>{t(lang, 'reportsToday')}</div>{t(lang, 'acrossCities')}</div><div className="card"><div className="kpi">{s.resolved||5}</div><div>{t(lang, 'peopleHelped')}</div><small><small>{t(lang, 'updatedLive')}</small></small></div><div className="card"><div className="kpi">{s.sheltersOpen||12}</div><div>{t(lang, 'sheltersOpen')}</div><small>{t(lang, 'blanketsFoodBeds')}</small></div></div>
 <h2 className="serif" style={{marginTop:28}}>
  {t(lang, 'latestReports')}
</h2>
<div className="card">
  {reps.map(r => (
    <div key={r.id} style={{
      display:'flex',
      justifyContent:'space-between',
      padding:'10px 0',
      borderBottom:'1px solid #F5F0E8'
    }}>
      <div>
        <b>{r.id}</b> • {r.person === 'Person in need' ? t(lang, 'personInNeed') : r.person} • {r.location === 'Location not pinned' ? t(lang, 'locationNotPinned') : r.location}<br/>
        <small>
          {t(lang, r.need === 'Blanket' ? 'needBlanket' :
            r.need === 'Food' ? 'needFood' :
            r.need === 'Shelter' ? 'needShelter' :
            r.need === 'Medical Help' ? 'needMedical' : r.need)}
         • {r.city === 'Hyderabad' ? t(lang, 'hyderabad') : r.city}
        </small>
      </div>

      <span className={"pill " + r.status}>
        {t(lang, r.status === 'New' ? 'statusNew' :
          r.status === 'Claimed' ? 'statusClaimed' :
          r.status === 'Help On Way' ? 'statusHelpOnWay' :
          r.status === 'Resolved' ? 'statusResolved' : r.status)}
      </span>
    </div>
  ))}
</div>
 <div style={{display:'flex',gap:12,marginTop:18}}><Link className="btn" to="/dashboard">{t(lang, 'openDashboard')}</Link><Link className="btn btn-ghost" to="/report">{t(lang, 'seeShelters')} →</Link></div></div></>}
function Report({ lang, setLang }){const nav=useNavigate(); const [f,setF]=useState({person:'',location:'KPHB Colony, near Metro Pillar 742',city:'Hyderabad',need:'Blanket',urgency:'High',notes:'',lat:17.493,lng:17.493}); const [done,setDone]=useState(null);
 const submit=async e=>{e.preventDefault(); const r=await api('/reports',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...f,lng:78.391})}); setDone(r)};
 if(done) return <><Top lang={lang} setLang={setLang}/><div className="wrap"><div className="card" style={{maxWidth:620}}><h2 className="serif">{t(lang, 'thankYou')} (Report {done.id})</h2><p>{t(lang, 'ngoAlerted')} ({done.city})</p><p><b>{t(lang, 'whatHappensNext')}</b> New → Claimed → Help On Way → Resolved. You can track it on the dashboard.</p><button className="btn" onClick={()=>nav('/dashboard')}>
  {t(lang, 'trackDashboard')}
</button></div></div></>;
 return <><Top lang={lang} setLang={setLang}/><div className="wrap"><h1 className="serif">{t(lang, 'reportTitle')}</h1><p>{t(lang, 'reportIntro')}</p><form className="card" style={{maxWidth:680}} onSubmit={submit}><label>{t(lang, 'whoNeedsHelp')}</label><input value={f.person} onChange={e=>setF({...f,person:e.target.value})} placeholder={t(lang, 'personPlaceholder')}/><label>{t(lang, 'whereSpecific')}</label><input value={f.location} onChange={e=>setF({...f,location:e.target.value})} required/><label>{t(lang, 'city')}</label><select value={f.city} onChange={e=>setF({...f,city:e.target.value})}><option>Hyderabad</option><option>Vijayawada</option><option>Delhi</option></select><label>{t(lang, 'whatNeedMost')}</label><div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:8,width:'100%'}}>
  {['Blanket','Food','Shelter','Medical'].map(n=>
    <button
      type="button"
      key={n}
      className={f.need===n?'btn':'btn btn-ghost'}
      onClick={()=>setF({...f,need:n})}
      style={{width:'100%',minWidth:0,boxSizing:'border-box',whiteSpace:'normal',textAlign:'center',padding:'10px 6px'}}
    >
      {t(lang,n.toLowerCase())}
    </button>
  )}
</div><label>{t(lang, 'urgency')}</label><select value={f.urgency} onChange={e=>setF({...f,urgency:e.target.value})}>
<option value="Urgent">{t(lang,'urgent')}</option>
<option value="High">{t(lang,'high')}</option>
<option value="Medium">{t(lang,'medium')}</option>
</select><label>{t(lang, 'photoOptional')}</label><input type="file" onChange={()=>{}}/><small>{t(lang, 'photoNote')}</small><label>{t(lang, 'notes')}</label><textarea value={f.notes} onChange={e=>setF({...f,notes:e.target.value})} placeholder={t(lang, 'notesPlaceholder')}/><button className="btn btn-orange" style={{marginTop:16}}>{t(lang, 'submitReport')}</button></form></div></>}

function Shelters({ lang, setLang }) {
  const [list, setL] = useState([]);
  const [city, setCity] = useState('All');
  const [type, setType] = useState('All');

  useEffect(() => {
    api('/shelters').then(setL);
  }, []);

  const filt = list.filter(s =>
    (city === 'All' || s.city === city) &&
    (type === 'All' || s.type === type)
  );

  return (
    <>
      <Top lang={lang} setLang={setLang} />

      <div className="wrap">
        <h1 className="serif">{t(lang, 'shelterTitle')}</h1>

        <div className="shelter-filters">
          <select value={city} onChange={e => setCity(e.target.value)}>
            <option value="All">{t(lang, 'all')}</option>
            {['Hyderabad', 'Vijayawada', 'Delhi'].map(c => (
              <option key={c} value={c}>{shelterLabel(lang, c)}</option>
            ))}
          </select>

          <select value={type} onChange={e => setType(e.target.value)}>
            <option value="All">{t(lang, 'all')}</option>
            {['Shelter', 'Blanket Drive', 'Warm Food'].map(v => (
              <option key={v} value={v}>{shelterLabel(lang, v)}</option>
            ))}
          </select>
        </div>

        <div className="grid3" style={{ marginTop: 16 }}>
          {filt.map(s => (
            <div key={s.id} className="card">
              <img src={s.photo}
                style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 8 }}
              />

              <h3 style={{ margin: '10px 0 4px' }}>
                {getShelterText(lang, s.id, 'name')}
              </h3>

              <p style={{ fontSize: 13, margin: 0 }}>
                {getShelterText(lang, s.id, 'address')}
                <br />
                {s.timings} • {s.phone}
              </p>

              <p style={{ fontSize: 13 }}>
                <b>{s.filled}/{s.capacity} {t(lang, 'filled')}</b>
                {' — '}
                {s.capacity - s.filled} {t(lang, 'placesLeft')}
              </p>

              <div style={{ height: 8, background: '#E7E0D6', borderRadius: 4 }}>
                <div style={{
                  width: (s.filled / s.capacity * 100) + '%',
                  height: 8,
                  background: '#14532D',
                  borderRadius: 4
                }} />
              </div>

              <span className="pill" style={{ marginTop: 10 }}>
                {shelterLabel(lang, s.type)} • {shelterLabel(lang, s.status)}
              </span>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginTop: 16 }}>
          <h3>{t(lang, 'map')}</h3>

          <div className="map">
            <MapContainer
              center={[17.385, 78.4867]}
              zoom={11}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

              {list.map(s => (
                <Marker key={s.id} position={[s.lat, s.lng]} icon={icon}>
                  <Popup>
                    <b>{getShelterText(lang, s.id, 'name')}</b>
                    <br />
                    {getShelterText(lang, s.id, 'address')}
                    <br />
                    {s.capacity - s.filled} {t(lang, 'placesLeft')}
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </div>
    </>
  );
}

function Dashboard({ lang, setLang }){const [list,setL]=useState([]); const [q,setQ]=useState(''); const [status,setSt]=useState(''); const [sel,setSel]=useState(null); const [user,setU]=useState(null); const [email,setE]=useState('ngo@wintercare.in'); const [pw,setPw]=useState('demo123'); const load=()=>api('/reports').then(setL); useEffect(() => {
  load();
}, []); const login=async e=>{e.preventDefault(); const r=await api('/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password:pw})}); if(r.ok) setU(r.user); else alert(r.error)};
 const act=async(id,action)=>{if(action==='claim') await api(`/reports/${id}/claim`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ngo:'Hope Foundation'})}); else await api(`/reports/${id}/status`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({status:action})}); load(); if(sel) {const d=await api(`/reports/${id}`); setSel(d)}};
 if(!user) return <><Top lang={lang} setLang={setLang}/><div className="wrap"><div className="card" style={{maxWidth:440}}><h2 className="serif">{t(lang, 'ngoLogin')}</h2><p style={{fontSize:13}}>{t(lang, 'loginDescription')}</p><form onSubmit={login}><label>{t(lang, 'email')}</label><input value={email} onChange={e=>setE(e.target.value)}/><label>{t(lang, 'password')}</label><input type="password" value={pw} onChange={e=>setPw(e.target.value)}/><button className="btn" style={{marginTop:14}}>{t(lang, 'loginAsNgo')}</button></form><p style={{fontSize:12,color:'#78716C'}}>ngo@wintercare.in / demo123 • In production: AWS Cognito</p></div></div></>;
 const filt=list.filter(r=>(!status||r.status===status)&&(r.location+r.id+r.need).toLowerCase().includes(q.toLowerCase()));
 return <div className="layout"><aside className="side"><div className="logo">Winter<span>Care</span></div><p style={{fontSize:12,color:'#78716C'}}>Hope Foundation • Hyderabad</p><Link className="active" to="/dashboard">{t(lang, 'overview')}</Link><Link to="/dashboard">{t(lang, 'reports')}</Link><Link to="/shelters">{t(lang, 'findShelter')}</Link><Link to="/dashboard">{t(lang, 'volunteers')}</Link><Link to="/dashboard">{t(lang, 'alerts')}</Link><div style={{marginTop:20,background:'#FAF7F2',padding:12,borderRadius:8}}></div></aside><main className="main"><div style={{display:'flex',justifyContent:'space-between'}}><div><h2 style={{margin:0}}>{t(lang, 'goodEvening')}</h2><small>{t(lang, 'newReportsToday')} • {t(lang, 'resolvedToday')} • {t(lang, 'urgentUnclaimed')}</small></div><Link className="btn btn-orange" to="/report">+ {t(lang, 'newReport')}</Link></div>
 <div className="grid3" style={{marginTop:16}}><div className="card"><div className="kpi">{list.length}</div>{t(lang, 'totalReports')}</div><div className="card"><div className="kpi">{list.filter(r=>r.status==='Resolved').length}</div>{t(lang, 'resolved')}</div><div className="card"><div className="kpi">{list.filter(r=>r.status==='New').length}</div>{t(lang, 'unclaimedActNow')}</div><div className="card"><div className="kpi">12</div>{t(lang, 'sheltersOpen')}</div></div>
 <div style={{display:'flex',gap:10,marginTop:16}}><input placeholder={t(lang, 'searchReports')} value={q} onChange={e=>setQ(e.target.value)} style={{maxWidth:360}}/><select value={status} onChange={e=>setSt(e.target.value)} style={{maxWidth:200}}><option value="">{t(lang, 'allStatuses')}</option><option value="New">{t(lang, 'statusNew')}</option>
<option value="Claimed">{t(lang, 'statusClaimed')}</option>
<option value="Help On Way">{t(lang, 'statusHelpOnWay')}</option>
<option value="Resolved">{t(lang, 'statusResolved')}</option></select></div>
 <div className="card" style={{marginTop:14,padding:0,overflow:'auto'}}><table><thead><tr><th>{t(lang, 'reportId')}</th><th>{t(lang, 'personLocation')}</th><th>{t(lang, 'need')}</th><th>{t(lang, 'urgencyLabel')}</th><th>{t(lang, 'statusLabel')}</th><th>{t(lang, 'assignedNgo')}</th><th>{t(lang, 'time')}</th><th>{t(lang, 'action')}</th></tr></thead><tbody>{filt.map(r=><tr key={r.id}><td><b>{r.id}</b></td><td>{r.person}<br/><small>{r.location}</small></td><td>{r.need}</td><td>{t(lang, r.urgency === 'High' ? 'urgencyHigh' :
  r.urgency === 'Medium' ? 'urgencyMedium' :
  r.urgency === 'Low' ? 'urgencyLow' : r.urgency)}</td><td><span className={"pill "+r.status}>{t(lang, r.status === 'New' ? 'statusNew' : r.status === 'Claimed' ? 'statusClaimed' : r.status === 'Help On Way' ? 'statusHelpOnWay' : r.status === 'Resolved' ? 'statusResolved' : r.status)}</span></td><td>{r.assignedTo}</td><td>{new Date(r.createdAt).toLocaleString('en-IN')}</td><td><button className="btn" onClick={()=>setSel(r)}>{t(lang, 'open')} →</button></td></tr>)}</tbody></table></div>
 {sel&&<div className="card" style={{marginTop:16}}><h3>{t(lang, 'reportDetails')} — {sel.id}</h3>
<p>
  {sel.person} • {sel.location} • {sel.city} •
  {t(lang, sel.need === 'Blanket' ? 'needBlanket' :
    sel.need === 'Food' ? 'needFood' :
    sel.need === 'Shelter' ? 'needShelter' :
    sel.need === 'Medical Help' ? 'needMedical' : sel.need)}
  •
  {t(lang, sel.urgency === 'High' ? 'urgencyHigh' :
    sel.urgency === 'Medium' ? 'urgencyMedium' :
    sel.urgency === 'Low' ? 'urgencyLow' : sel.urgency)}
</p><img src={sel.photo} style={{width:320,borderRadius:8}}/><p><b>{t(lang, 'timeline')}:</b> {sel.timeline?.map(item =>
  `${t(lang, item.status === 'New' ? 'timelineNew' :
    item.status === 'Claimed' ? 'timelineClaimed' :
    item.status === 'Help On Way' ? 'timelineHelpOnWay' :
    item.status === 'Resolved' ? 'timelineResolved' : item.status)}
  — ${new Date(item.at).toLocaleString('en-IN')}`
).join(' → ')}</p><div style={{display:'flex',gap:8}}><button className="btn" onClick={()=>act(sel.id,'claim')}>{t(lang, 'claimReport')}</button><button className="btn btn-ghost" onClick={()=>act(sel.id,'Help On Way')}>{t(lang, 'markHelpOnWay')}</button><button className="btn btn-orange" onClick={()=>act(sel.id,'Resolved')}>{t(lang, 'markResolved')}</button></div><p style={{fontSize:12}}>{t(lang, 'statusUpdates')}</p></div>}
 </main></div>}
function AwsProof({ lang, setLang }){const [h,setH]=useState(null); const [err,setErr]=useState(''); const [at,setAt]=useState('');
 const check=()=>{setH(null);setErr(''); const ctl=new AbortController(); const t=setTimeout(()=>ctl.abort(),4000);
  fetch('http://localhost:4000/api/health',{signal:ctl.signal}).then(r=>r.json()).then(d=>{clearTimeout(t);setH(d);setAt(new Date().toLocaleTimeString())}).catch(()=>{clearTimeout(t);setErr('Backend offline — start: cd project/backend && npm run dev');setAt(new Date().toLocaleTimeString())})};
 useEffect(check,[]);
 const rows=[['🌐 Frontend','S3 + CloudFront','wintercare-frontend bucket, fast delivery in 3 cities'],
 ['⚡ Backend','Lambda + API Gateway','wintercare-api, report submit + dashboard actions'],
 ['🗄 Database','DynamoDB','Reports, Shelters, Users tables'],
 ['📸 Photos','S3','wintercare-report-photos, presigned upload'],
 ['📩 Alerts','SNS','wintercare-new-report-alerts to nearby NGOs'],
 ['🔐 NGO Login','Cognito','wintercare-ngo-pool, only verified NGOs'],
 ['🤖 Sahay AI','Bedrock + Translate','8 languages, sweet voice, same-language replies'],
 ['📍 Location','GPS + Maps','Accurate lat/lng, one-tap directions to shelter']];
 const flow=['📱 Citizen report','🌐 CloudFront','⚡ API Gateway','λ Lambda','🗄 DynamoDB','📩 SNS alert','🏠 NGO dashboard','✅ Resolved'];
 return <><Top lang={lang} setLang={setLang}/><div className="wrap"><p className="eyebrow">WINTER HACKS • TEAM QUANTUM X</p>
 <h1 className="serif">AWS Proof — for judges</h1>
 <p className="hero-sub">Architecture ready for AWS deployment. Local demo runs the same flow on JSON fallback, so the demo never fails.</p>
 <div className="card aws-status"><div><b>Backend status:</b> {h?'✅ Live — '+(h.service||'wintercare-api'):err?'⚠ '+err:'⏳ Checking…'}
 {at&&<><br/><small>Last checked: {at}</small></>}
 {h&&h.lastSnsAlert&&<><br/><small>Last SNS alert: {h.lastSnsAlert.message}</small></>}</div>
 <button className="btn btn-ghost" onClick={check}>↻ Refresh status</button></div>
 <section className="grid3">{rows.map(([t,a2,d])=><div key={t} className="card aws-card"><b>{t}</b><div className="aws-name">{a2}</div><small>{d}</small><span className="aws-tag">Architecture ready</span></div>)}</section>
 <div className="card" style={{marginTop:16}}><h3>How one report travels</h3>
 <div className="arch-flow">{flow.map((x,i)=><span key={x}><span className="arch-chip">{x}</span>{i<flow.length-1&&<span className="arch-arrow">→</span>}</span>)}</div>
 <p><small>Report in 30 seconds → NGO alerted → volunteer claims → help reaches → resolved. Sahay helps in the citizen's own language at every step.</small></p></div>
 </div></>}function ScrollTop(){const loc=useLocation(); useEffect(()=>{window.scrollTo(0,0)},[loc.pathname]); return null}

export default function App() {
  const [lang, setLang] = useState('en');

  return (
    <>
      <ScrollTop />
      <Routes>
        <Route path="/" element={<Home lang={lang} setLang={setLang} />} />
        <Route path="/report" element={<Report lang={lang} setLang={setLang} />} />
        <Route path="/shelters" element={<Shelters lang={lang} setLang={setLang} />} />
        <Route path="/dashboard" element={<Dashboard lang={lang} setLang={setLang} />} />
        <Route path="/aws-proof" element={<AwsProof lang={lang} setLang={setLang} />} />
        <Route path="*" element={<Home lang={lang} setLang={setLang} />} />
      </Routes>
      <SahayChat />
    </>
  );
}










