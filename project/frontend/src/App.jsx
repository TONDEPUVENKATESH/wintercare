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

function Top({ lang, setLang }) {
  return (
    <header className="top">
      <Link className="logo" to="/">
        Winter<span>Care</span>
      </Link>

    <nav className="nav">
      <Link to="/report">{t(lang, 'reportHelp')}</Link>
      <Link to="/shelters">{t(lang, 'findShelter')}</Link>
      <Link to="/dashboard">{t(lang, 'dashboard')}</Link>
      <Link to="/aws-proof">{t(lang, 'awsProof')}</Link>
    </nav>

      <div className="header-actions">
       <LanguageSwitcher lang={lang} setLang={setLang}/>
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
 <h2 className="serif" style={{marginTop:28}}>{t(lang, 'latestReports')}</h2><div className="card">{reps.map(r=><div key={r.id} style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid #F5F0E8'}}><div><b><b>{r.id}</b></b> • {r.person} • {r.location}<br/><small>{r.need} • {r.city}</small></div><span className={"pill "+r.status}>{r.status}</span></div>)}</div>
 <div style={{display:'flex',gap:12,marginTop:18}}><Link className="btn" to="/dashboard">{t(lang, 'openDashboard')}</Link><Link className="btn btn-ghost" to="/report">{t(lang, 'seeShelters')} →</Link></div></div></>}
function Report({ lang, setLang }){const nav=useNavigate(); const [f,setF]=useState({person:'',location:'KPHB Colony, near Metro Pillar 742',city:'Hyderabad',need:'Blanket',urgency:'High',notes:'',lat:17.493,lng:17.493}); const [done,setDone]=useState(null);
 const submit=async e=>{e.preventDefault(); const r=await api('/reports',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...f,lng:78.391})}); setDone(r)};
 if(done) return <><Top lang={lang} setLang={setLang}/><div className="wrap"><div className="card" style={{maxWidth:620}}><h2 className="serif">{t(lang, 'thankYou')} (Report {done.id})</h2><p>{t(lang, 'ngoAlerted')} ({done.city})</p><p><b>{t(lang, 'whatHappensNext')}</b> New → Claimed → Help On Way → Resolved. You can track it on the dashboard.</p><button className="btn" onClick={()=>nav('/dashboard')}>
  {t(lang, 'trackDashboard')}
</button></div></div></>;
 return <><Top lang={lang} setLang={setLang}/><div className="wrap"><h1 className="serif">{t(lang, 'reportTitle')}</h1><p>{t(lang, 'reportIntro')}</p><form className="card" style={{maxWidth:680}} onSubmit={submit}><label>{t(lang, 'whoNeedsHelp')}</label><input value={f.person} onChange={e=>setF({...f,person:e.target.value})} placeholder={t(lang, 'personPlaceholder')}/><label>{t(lang, 'whereSpecific')}</label><input value={f.location} onChange={e=>setF({...f,location:e.target.value})} required/><label>{t(lang, 'city')}</label><select value={f.city} onChange={e=>setF({...f,city:e.target.value})}><option>Hyderabad</option><option>Vijayawada</option><option>Delhi</option></select><label>{t(lang, 'whatNeedMost')}</label><div style={{display:'flex',gap:8}}>{['Blanket','Food','Shelter','Medical'].map(n=><button type="button" key={n} className={f.need===n?'btn':'btn btn-ghost'} onClick={()=>setF({...f,need:n})}>{t(lang,n.toLowerCase())}</button>)}</div><label>{t(lang, 'urgency')}</label><select value={f.urgency} onChange={e=>setF({...f,urgency:e.target.value})}>
<option value="Urgent">{t(lang,'urgent')}</option>
<option value="High">{t(lang,'high')}</option>
<option value="Medium">{t(lang,'medium')}</option>
</select><label>{t(lang, 'photoOptional')}</label><input type="file" onChange={()=>{}}/><small>{t(lang, 'photoNote')}</small><label>{t(lang, 'notes')}</label><textarea value={f.notes} onChange={e=>setF({...f,notes:e.target.value})} placeholder={t(lang, 'notesPlaceholder')}/><button className="btn btn-orange" style={{marginTop:16}}>{t(lang, 'submitReport')}</button></form></div></>}
function Shelters({ lang, setLang }){const [list,setL]=useState([]); const [city,setCity]=useState('All'); const [type,setType]=useState('All'); useEffect(()=>{api('/shelters').then(setL)},[]); const filt=list.filter(s=>(city==='All'||s.city===city)&&(type==='All'||s.type===type)); return <><Top lang={lang} setLang={setLang}/><div className="wrap"><h1 className="serif">{t(lang, 'shelterTitle')}</h1><div className="shelter-filters"><select value={city} onChange={e=>setCity(e.target.value)} style={{maxWidth:220}}><option>{t(lang, 'all')}</option><option>Hyderabad</option><option>Vijayawada</option><option>Delhi</option></select><select value={type} onChange={e=>setType(e.target.value)} style={{maxWidth:220}}><option value="All">{t(lang, 'all')}</option><option>Shelter</option><option>Blanket Drive</option><option>Warm Food</option></select></div><div className="grid3" style={{marginTop:16}}>{filt.map(s=><div key={s.id} className="card"><img src={s.photo} style={{width:'100%',height:150,objectFit:'cover',borderRadius:8}}/><h3 style={{margin:'10px 0 4px'}}>{s.name}</h3><p style={{fontSize:13,margin:0}}>{s.address}<br/>{s.timings} • {s.phone}</p><p style={{fontSize:13}}><b>{s.filled}/{s.capacity} {t(lang, 'filled')}</b> — {s.capacity-s.filled} {t(lang, 'placesLeft')}</p><div style={{height:8,background:'#E7E0D6',borderRadius:4}}><div style={{width:(s.filled/s.capacity*100)+'%',height:8,background:'#14532D',borderRadius:4}}></div></div><span className="pill" style={{marginTop:10}}>{s.type} • {s.status}</span></div>)}</div><div className="card" style={{marginTop:16}}><h3>{t(lang, 'map')}</h3><div className="map"><MapContainer center={[17.385,78.4867]} zoom={11} style={{height:'100%',width:'100%'}}><TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/><Marker position={[17.493,78.391]} icon={icon}><Popup>KPHB Night Shelter — 18 beds left</Popup></Marker><Marker position={[16.506,80.648]} icon={icon}><Popup>Benz Circle Blanket Drive</Popup></Marker><Marker position={[28.643,77.219]} icon={icon}><Popup>Paharganj Night Shelter</Popup></Marker></MapContainer></div></div></div></>}
function Dashboard({ lang, setLang }){const [list,setL]=useState([]); const [q,setQ]=useState(''); const [status,setSt]=useState(''); const [sel,setSel]=useState(null); const [user,setU]=useState(null); const [email,setE]=useState('ngo@wintercare.in'); const [pw,setPw]=useState('demo123'); const load=()=>api('/reports').then(setL); useEffect(load,[]); const login=async e=>{e.preventDefault(); const r=await api('/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password:pw})}); if(r.ok) setU(r.user); else alert(r.error)};
 const act=async(id,action)=>{if(action==='claim') await api(`/reports/${id}/claim`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ngo:'Hope Foundation'})}); else await api(`/reports/${id}/status`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({status:action})}); load(); if(sel) {const d=await api(`/reports/${id}`); setSel(d)}};
 if(!user) return <><Top lang={lang} setLang={setLang}/><div className="wrap"><div className="card" style={{maxWidth:440}}><h2 className="serif">NGO / Volunteer login</h2><p style={{fontSize:13}}>Demo login is pre-filled. Citizens do <b>not</b> need to login to report.</p><form onSubmit={login}><label>Email</label><input value={email} onChange={e=>setE(e.target.value)}/><label>Password</label><input type="password" value={pw} onChange={e=>setPw(e.target.value)}/><button className="btn" style={{marginTop:14}}>Login as NGO</button></form><p style={{fontSize:12,color:'#78716C'}}>ngo@wintercare.in / demo123 • In production: AWS Cognito</p></div></div></>;
 const filt=list.filter(r=>(!status||r.status===status)&&(r.location+r.id+r.need).toLowerCase().includes(q.toLowerCase()));
 return <div className="layout"><aside className="side"><div className="logo">Winter<span>Care</span></div><p style={{fontSize:12,color:'#78716C'}}>Hope Foundation • Hyderabad</p><Link className="active" to="/dashboard">Overview</Link><Link to="/dashboard">Reports</Link><Link to="/shelters">Shelters</Link><Link to="/dashboard">Volunteers</Link><Link to="/dashboard">Alerts</Link><Link to="/dashboard">Settings</Link><div style={{marginTop:20,background:'#FAF7F2',padding:12,borderRadius:8}}><b>Elderly check-ins</b><p style={{fontSize:12}}>1 missed today — Lakshmi Amma, KPHB. Call family.</p></div></aside><main className="main"><div style={{display:'flex',justifyContent:'space-between'}}><div><h2 style={{margin:0}}>Good evening, Meera</h2><small>18 new reports today • 5 resolved • 2 urgent unclaimed</small></div><Link className="btn btn-orange" to="/report">+ New report</Link></div>
 <div className="grid3" style={{marginTop:16}}><div className="card"><div className="kpi">{list.length}</div>Total reports</div><div className="card"><div className="kpi">{list.filter(r=>r.status==='Resolved').length}</div>Resolved</div><div className="card"><div className="kpi">{list.filter(r=>r.status==='New').length}</div>Unclaimed — act now</div><div className="card"><div className="kpi">12</div>Shelters open</div></div>
 <div style={{display:'flex',gap:10,marginTop:16}}><input placeholder="Search by ID, location, need…" value={q} onChange={e=>setQ(e.target.value)} style={{maxWidth:360}}/><select value={status} onChange={e=>setSt(e.target.value)} style={{maxWidth:200}}><option value="">All statuses</option><option>New</option><option>Claimed</option><option>Help On Way</option><option>Resolved</option></select></div>
 <div className="card" style={{marginTop:14,padding:0,overflow:'auto'}}><table><thead><tr><th>Report ID</th><th>Person / Location</th><th>Need</th><th>Urgency</th><th>Status</th><th>Assigned NGO</th><th>Time</th><th>Action</th></tr></thead><tbody>{filt.map(r=><tr key={r.id}><td><b>{r.id}</b></td><td>{r.person}<br/><small>{r.location}</small></td><td>{r.need}</td><td>{r.urgency}</td><td><span className={"pill "+r.status}>{r.status}</span></td><td>{r.assignedTo}</td><td>{new Date(r.createdAt).toLocaleString('en-IN')}</td><td><button className="btn" onClick={()=>setSel(r)}>Open →</button></td></tr>)}</tbody></table></div>
 {sel&&<div className="card" style={{marginTop:16}}><h3>{sel.id} — {sel.person}</h3><p>{sel.location} • {sel.city} • {sel.need} • {sel.urgency}</p><img src={sel.photo} style={{width:320,borderRadius:8}}/><p><b>Timeline:</b> {sel.timeline?.map(t=>`${t.status} — ${new Date(t.at).toLocaleString('en-IN')}`).join(' → ')}</p><div style={{display:'flex',gap:8}}><button className="btn" onClick={()=>act(sel.id,'claim')}>Claim report</button><button className="btn btn-ghost" onClick={()=>act(sel.id,'Help On Way')}>Mark Help On Way</button><button className="btn btn-orange" onClick={()=>act(sel.id,'Resolved')}>Mark Resolved</button></div><p style={{fontSize:12}}>Status updates save live. Refresh shows the new status in the table.</p></div>}
 </main></div>}
function AwsProof(){const [h,setH]=useState(null); const [err,setErr]=useState(''); const [at,setAt]=useState('');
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
 return <><Top/><div className="wrap"><p className="eyebrow">WINTER HACKS • TEAM QUANTUM X</p>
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
 </div><Foot/></>}function ScrollTop(){const loc=useLocation(); useEffect(()=>{window.scrollTo(0,0)},[loc.pathname]); return null}
export default function App(){return <><ScrollTop/><Routes>
 <Route path="/" element={<Home/>}/><Route path="/report" element={<Report/>}/>
 <Route path="/shelters" element={<Shelters/>}/><Route path="/dashboard" element={<Dashboard/>}/>
 <Route path="/aws-proof" element={<AwsProof/>}/><Route path="*" element={<Home/>}/>
 </Routes><SahayChat/></>}










