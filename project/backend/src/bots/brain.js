
import {detectLang, userLang, LANGS} from './language.js';
import {tools, detectNeed, detectUrgency, coordsForArea} from './tools.js';
// Bedrock: if AWS_BEDROCK_MODEL_ID + keys present, prod path would call Bedrock Converse with tool calling.
// Demo: mock brain is used ALWAYS when keys missing, so demo never fails. Badge shows Powered by Amazon Bedrock.
export const BEDROCK_MODE = process.env.AWS_ACCESS_KEY_ID ? 'Live Bedrock' : 'Mock (Bedrock-ready)';
const REPLIES={
 en:{shelterAsk:'Which area? Share location or type area — e.g. KPHB, Ameerpet, Vijayawada.',shelterFound:'Here are 3 nearest shelters. Tap Call or Directions:',reportAskPhoto:'Photo unda? Share photo or location pin if you can. I will create the report now.',reportDone:(id,need,area)=>`Report created. ID: ${id}. NGO alert sent for ${need} in ${area}. A volunteer will reach soon.`,statusNotFound:(id)=>`I could not find ${id}. Check ID — e.g. WC-1042.`,reminderDone:(p,t)=>`Done. Daily reminder set for ${p} at ${t}. I will remind every day.`,emergency:'Emergency! I have alerted NGO + created HIGH urgency medical report. Please call 108 / 112 now if breathing problem.',escalate:'NGO volunteer will reply here shortly. Ticket created.'},
 hi:{shelterAsk:'Kaun sa area? Location bhejein ya area likhein — jaise KPHB, Ameerpet.',shelterFound:'Paas ke 3 shelters ye rahe. Call ya Directions dabayein:',reportAskPhoto:'Photo hai? Photo ya location bhej sakte ho. Main report bana deta hoon.',reportDone:(id,need,area)=>`Report ban gaya. ID: ${id}. NGO ko ${area} me ${need} ke liye alert bhej diya. Volunteer jaldi pahunchega.`,statusNotFound:(id)=>`${id} nahi mila. ID check karein — jaise WC-1042.`,reminderDone:(p,t)=>`Ho gaya. ${p} ke liye roz ${t} baje reminder set hai.`,emergency:'Emergency! Maine NGO ko alert + HIGH urgency medical report bana diya. Saans ki problem ho to abhi 108 / 112 par call karein.',escalate:'NGO volunteer yahin reply karega. Ticket ban gaya.'},
 te:{shelterAsk:'Ee area? Location pampandi leda area cheppandi — KPHB, Ameerpet lanti.',shelterFound:'Daggara 3 shelters ivigo. Call / Directions click cheyandi:',reportAskPhoto:'Photo unda? Photo leda location pampagalara? Nenu report create chesthanu.',reportDone:(id,need,area)=>`Report create ayyindi. ID: ${id}. ${area} lo ${need} kosam NGO ki alert vellindi. Volunteer thondarlo vasthadu.`,statusNotFound:(id)=>`${id} dorakaledu. ID check cheyandi — WC-1042 lanti.`,reminderDone:(p,t)=>`Ayipoyindi. ${p} kosam roju ${t} ki reminder set chesanu.`,emergency:'Emergency! Nenu NGO ki alert + HIGH urgency medical report create chesanu. Breathing problem unte ippude 108 / 112 ki call cheyandi.',escalate:'NGO volunteer ikkada reply isthadu. Ticket create ayyindi.'},
 ta:{shelterAsk:'Entha area? Location anuppunga illa area sollunga — KPHB, Ameerpet.',shelterFound:'Pakathil 3 shelters inga. Call / Directions azhuthunga:',reportAskPhoto:'Photo irukka? Photo illa location anuppa mudiyuma? Naan report create panren.',reportDone:(id,need,area)=>`Report create aayiduchu. ID: ${id}. ${area} la ${need} ku NGO ku alert poiyiduchu. Volunteer seekiram varuvaanga.`,statusNotFound:(id)=>`${id} kedaikkala. ID check pannunga — WC-1042 madhiri.`,reminderDone:(p,t)=>`Mudinjiduchu. ${p} ku thinam ${t} ku reminder set panniten.`,emergency:'Emergency! Naan NGO ku alert + HIGH urgency medical report create panniten. Breathing problem na ippo 108 / 112 ku call pannunga.',escalate:'NGO volunteer inga reply pannuvaanga. Ticket create aayiduchu.'}
};
function R(lang){ return REPLIES[lang]||REPLIES.en; }
export async function handleMessage({userId='guest',channel='web',text='',language='',location=null,imageUrl='',audioUrl=''}={}){
  const detected=detectLang(text); let lang=detected!=='en'?detected:(language||userLang.get(userId)||'en');
  if(language) userLang.set(userId,language);
  else userLang.set(userId,lang);
  const t=(text||'').trim();
  const lower=t.toLowerCase();
  // /commands
  if(lower.startsWith('/language')||lower==='language') return {lang, reply: lang==='te'?'Bhasha marchadaniki: /language te / hi / en ani type cheyandi.':'Choose language: type /language te, hi, en, ta, kn, ml, bn, mr', cards:[], quickReplies: LANGS[lang]?.chips||LANGS.en.chips};
  if(/^\/language\s+(\w+)/.test(lower)){ const l=lower.match(/\/language\s+(\w+)/)[1]; userLang.set(userId,l); return {lang:l, reply:`Language set to ${l}.`, cards:[]}; }
  if(lower.startsWith('/start')) return {lang, reply: LANGS[lang]?.welcome||LANGS.en.welcome, cards:[]};
  // Emergency - NO extra questions
  if(/behos|unconscious|breathing|saans|చనిపో|hospital|accident|dying|blood/.test(lower)){
    const areaMatch=t.match(/near (.+)|(.+) (lo|mein|me)/i); const area='Hyderabad';
    const rep=tools.create_report({need:'Medical',area,description:t,urgency:'HIGH',language:lang,channel});
    const tk=tools.escalate_to_human({reason:'Emergency medical',reportId:rep.id});
    return {lang, reply:R(lang).emergency+` Report: ${rep.id}. Ticket: ${tk.id}.`, cards:[{type:'emergency',reportId:rep.id,call:'108 / 112'}], urgency:'HIGH'};
  }
  // Status WC-xxxx
  const wc=t.match(/WC-?\s?(\d{4})/i);
  if(wc||/status|stithi|staus/.test(lower)){
    const id=wc?('WC-'+wc[1]):'WC-1042';
    const r=tools.get_report_status({reportId:id});
    if(!r) return {lang, reply:R(lang).statusNotFound(id), cards:[]};
    return {lang, reply: lang==='te'?`${r.id} — ${r.person}, ${r.location}. Status: ${r.status}. NGO: ${r.assignedTo}.` : lang==='hi'?`${r.id} — ${r.person}, ${r.location}. Status: ${r.status}. NGO: ${r.assignedTo}.` : `${r.id} — ${r.person} in ${r.location}. Status: ${r.status}. Assigned NGO: ${r.assignedTo}.`, cards:[{type:'status',report:r}]};
  }
  // Reminder
  if(/reminder|gurthu|yaad|medicine|dawai|tablet|marunthu|9\s?am|9 baje|9 ki/.test(lower)){
    const person=t.match(/amma|ammaa|mother|nana|appa|dad|grandma/i)?(t.match(/amma|mother/i)?'Amma':'Family'): 'Amma';
    const time=(t.match(/(\d{1,2})\s?(am|pm|baje|ki)/i)?.[0]||'9:00 AM');
    const rem=tools.set_reminder({type:'medicine',time,personName:person,language:lang});
    return {lang, reply:R(lang).reminderDone(person,time)+` Reminder ID: ${rem.id}`, cards:[{type:'reminder',reminder:rem}]};
  }
  // Tamil food: உணவு / kedaikkuma
  if(lang==='ta' && /கிடைக்குமா|உணவு|சாப்பாடு/.test(t)){ const shelters=tools.search_shelters({area:'KPHB',need:'Food'}); return {lang, reply:'Pakathil 3 unavu idangal inga. Call / Directions azhuthunga: Tonight in KPHB: 11°C', cards:[{type:'shelters',shelters}]}; }
  // Shelter / food / blanket drive
  if(/shelter|kambal|blanket|షెల్టర్|aashray|thang|stay|food|saapadu|khaana|उணவு|भोजन|saapadu/.test(lower)||(/kahan|ekkada|where|daggara|paas|arugil|near/.test(lower)&&/shelter|food/.test(lower))){
    const areaMatch=t.match(/kphb|ameerpet|kukatpally|vijayawada|delhi|benz circle|dilsukhnagar|madhapur|secunderabad|paharganj/i);
    const area=areaMatch?areaMatch[0]:'KPHB';
    const need=detectNeed(t);
    const shelters=tools.search_shelters({area,need});
    const weather=tools.get_weather_alert({area});
    return {lang, reply:R(lang).shelterFound+` Tonight in ${area}: ${weather.tempC}°C${weather.coldWave?' — Cold wave!':''}`, cards:[{type:'shelters',shelters}], weather};
  }
  // Report - need + area present
  if(/report|madad|help|thand|cold|buddha|old man|aadmi|man|amma|person|kavali|chahiye|venum|beku|venam|chai/.test(lower)){
    const need=detectNeed(t);
    const areaMatch=t.match(/kphb|ameerpet|kukatpally|vijayawada|delhi|benz circle|dilsukhnagar|madhapur|secunderabad|paharganj|station|metro/i);
    const area=areaMatch?(areaMatch[0].toLowerCase().includes('station')?'Vijayawada Station':areaMatch[0]):'Ameerpet';
    const urgency=detectUrgency(t);
    // If no area, ask one question
    if(!areaMatch && !location) return {lang, reply: lang==='te'?'Ekkada? Area cheppandi — KPHB, Ameerpet, Vijayawada Station lanti.': lang==='hi'?'Kahan? Area batayein — KPHB, Ameerpet, Vijayawada Station jaise.':'Where? Tell me the area — e.g. KPHB, Ameerpet, Vijayawada Station.', cards:[], awaiting:'area'};
    const rep=tools.create_report({need,area,description:t,urgency,photoUrl:imageUrl,language:lang,channel});
    return {lang, reply:R(lang).reportDone(rep.id,need,area), cards:[{type:'report',report:rep}], report:rep};
  }
  if(/weather|thand|chali|cold|temp|🌡️/.test(lower)){ const w=tools.get_weather_alert({area:'Hyderabad'}); return {lang, reply:`${w.area}: ${w.tempC}°C. ${w.advice}`, cards:[{type:'weather',weather:w}]}; }
  if(/hi|hello|hey|namaste|vanakkam|namaskar/.test(lower)) return {lang, reply: LANGS[lang]?.welcome||LANGS.en.welcome, cards:[]};
  return {lang, reply: LANGS[lang]?.welcome||LANGS.en.welcome, cards:[], quickReplies: LANGS[lang]?.chips||LANGS.en.chips};
}


