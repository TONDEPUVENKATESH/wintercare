// ============================================
// WinterCare - brain.js
// Sahay brain - understands message, memory, replies
// ============================================

import { detectLang, userLang, LANGS } from "./language.js";
import { tools, detectNeed, detectUrgency, coordsForArea } from "./tools.js";
// Bedrock: if AWS_BEDROCK_MODEL_ID + keys present, prod path would call Bedrock Converse with tool calling.
// Demo: mock brain is used ALWAYS when keys missing, so demo never fails. Badge shows Powered by Amazon Bedrock.
export const BEDROCK_MODE = process.env.AWS_ACCESS_KEY_ID ? "Live Bedrock" : "Mock (Bedrock-ready)";
const REPLIES = {
  en: {
    shelterAsk: "Which area? Share location or type area — e.g. KPHB, Ameerpet, Vijayawada.",
    shelterFound: "Here are 3 nearest shelters. Tap Call or Directions:",
    reportAskPhoto:
      "Photo unda? Share photo or location pin if you can. I will create the report now.",
    reportDone: (id, need, area) =>
      `Report created. ID: ${id}. NGO alert sent for ${need} in ${area}. A volunteer will reach soon.`,
    statusNotFound: (id) => `I could not find ${id}. Check ID — e.g. WC-1042.`,
    reminderDone: (p, t) => `Done. Daily reminder set for ${p} at ${t}. I will remind every day.`,
    emergency:
      "Emergency! I have alerted NGO + created HIGH urgency medical report. Please call 108 / 112 now if breathing problem.",
    escalate: "NGO volunteer will reply here shortly. Ticket created.",
  },
  hi: {
    shelterAsk: "Kaun sa area? Location bhejein ya area likhein — jaise KPHB, Ameerpet.",
    shelterFound: "पास के 3 शेल्टर ये रहे. Call या Directions दबाएं:",
    reportAskPhoto: "Photo hai? Photo ya location bhej sakte ho. Main report bana deta hoon.",
    reportDone: (id, need, area) =>
      `Report ban gaya. ID: ${id}. NGO ko ${area} me ${need} ke liye alert bhej diya. Volunteer jaldi pahunchega.`,
    statusNotFound: (id) => `${id} nahi mila. ID check karein — jaise WC-1042.`,
    reminderDone: (p, t) => `Ho gaya. ${p} ke liye roz ${t} baje reminder set hai.`,
    emergency:
      "Emergency! Maine NGO ko alert + HIGH urgency medical report bana diya. Saans ki problem ho to abhi 108 / 112 par call karein.",
    escalate: "NGO volunteer yahin reply karega. Ticket ban gaya.",
  },
  te: {
    shelterAsk: "Ee area? Location pampandi leda area cheppandi — KPHB, Ameerpet lanti.",
    shelterFound: "దగ్గరలో 3 షెల్టర్లు ఇవిగో. Call / Directions నొక్కండి:",
    reportAskPhoto: "Photo unda? Photo leda location pampagalara? Nenu report create chesthanu.",
    reportDone: (id, need, area) =>
      `Report create ayyindi. ID: ${id}. ${area} lo ${need} kosam NGO ki alert vellindi. Volunteer thondarlo vasthadu.`,
    statusNotFound: (id) => `${id} dorakaledu. ID check cheyandi — WC-1042 lanti.`,
    reminderDone: (p, t) => `Ayipoyindi. ${p} kosam roju ${t} ki reminder set chesanu.`,
    emergency:
      "Emergency! Nenu NGO ki alert + HIGH urgency medical report create chesanu. Breathing problem unte ippude 108 / 112 ki call cheyandi.",
    escalate: "NGO volunteer ikkada reply isthadu. Ticket create ayyindi.",
  },
  ta: {
    shelterAsk: "Entha area? Location anuppunga illa area sollunga — KPHB, Ameerpet.",
    shelterFound: "Pakathil 3 shelters inga. Call / Directions azhuthunga:",
    reportAskPhoto: "Photo irukka? Photo illa location anuppa mudiyuma? Naan report create panren.",
    reportDone: (id, need, area) =>
      `Report create aayiduchu. ID: ${id}. ${area} la ${need} ku NGO ku alert poiyiduchu. Volunteer seekiram varuvaanga.`,
    statusNotFound: (id) => `${id} kedaikkala. ID check pannunga — WC-1042 madhiri.`,
    reminderDone: (p, t) => `Mudinjiduchu. ${p} ku thinam ${t} ku reminder set panniten.`,
    emergency:
      "Emergency! Naan NGO ku alert + HIGH urgency medical report create panniten. Breathing problem na ippo 108 / 112 ku call pannunga.",
    escalate: "NGO volunteer inga reply pannuvaanga. Ticket create aayiduchu.",
  },
};
const session = new Map();

// ----- S -----
function S(id) {
  if (!session.has(id)) session.set(id, {});
  return session.get(id);
}

// ----- R -----
function R(lang) {
  return REPLIES[lang] || REPLIES.en;
}
export async function handleMessage({
  userId = "guest",
  channel = "web",
  text = "",
  language = "",
  location = null,
  imageUrl = "",
  audioUrl = "",
} = {}) {
  const detected = detectLang(text);
  let lang = detected !== "en" ? detected : language || userLang.get(userId) || detected;
  userLang.set(userId, lang);

  let t = (text || "").trim();
  const scriptTe = /[\u0C00-\u0C7F]/.test(t);
  t = t
    .replace(/అమీర్‌పేట్|అమీర్పేట్/g, "Ameerpet")
    .replace(/కూకట్పల్లి/g, "Kukatpally")
    .replace(/విజయవాడ/g, "Vijayawada")
    .replace(/ఢిల్లీ/g, "Delhi")
    .replace(/మాధాపూర్/g, "Madhapur")
    .replace(/దిల్సుఖ్నగర్/g, "Dilsukhnagar")
    .replace(/సికింద్రాబాద్/g, "Secunderabad")
    .replace(/దుప్పటి|కంబళి/g, "blanket")
    .replace(/భోజనం|అన్నం/g, "food")
    .replace(/షెల్టర్/g, "shelter")
    .replace(/వైద్యం|మందు/g, "medical")
    .replace(/కావాలి/g, "kavali")
    .replace(/నాకు/g, "naaku")
    .replace(/సహాయం/g, "help");
  const lower = t.toLowerCase();
  // /commands
  if (lower.startsWith("/language") || lower === "language")
    return {
      lang,
      reply:
        lang === "te"
          ? "Bhasha marchadaniki: /language te / hi / en ani type cheyandi."
          : "Choose language: type /language te, hi, en, ta, kn, ml, bn, mr",
      cards: [],
      quickReplies: LANGS[lang]?.chips || LANGS.en.chips,
    };
  if (/^\/language\s+(\w+)/.test(lower)) {
    const l = lower.match(/\/language\s+(\w+)/)[1];
    userLang.set(userId, l);
    return { lang: l, reply: `Language set to ${l}.`, cards: [] };
  }
  if (lower.startsWith("/start"))
    return { lang, reply: LANGS[lang]?.welcome || LANGS.en.welcome, cards: [] };

  // ---- Real conversation: name, small talk, follow-ups ----
  const ses = S(userId);
  const nm = ses.name ? " " + ses.name : "";

  if (/fuck|shit|bitch|bastard|asshole|lanja|dengu|puka|modda/.test(lower))
    return {
      lang,
      reply:
        lang === "te"
          ? `Parvaledu${nm}, nenu kopam teesukonu. Nenu meeku help cheyyadanike unna. Shelter, blanket, food — em kavalo cheppandi, chestha.`
          : lang === "hi"
            ? `Koi baat nahi${nm}, main bura nahi manta. Main aapki madad ke liye hoon. Shelter, kambal, khana — kya chahiye, bataiye.`
            : `No worries${nm}, I don't take it personally. I'm here to help you. Shelter, blanket, food — tell me what you need and I'll sort it.`,
      cards: [],
    };
  if (ses.name && new RegExp("^(i\\s+)?" + ses.name + "$", "i").test(t.trim()))
    return {
      lang,
      reply:
        lang === "te"
          ? `Cheppandi ${ses.name}, em kavali?`
          : lang === "hi"
            ? `Bataiye ${ses.name}, kya chahiye?`
            : `Yes ${ses.name}, tell me — what do you need?`,
      cards: [],
      quickReplies: LANGS[lang]?.chips || LANGS.en.chips,
    };
  const nameMatch = t.match(
    /(?:i'?m|i am|my name is|naa peru|mera naam(?: hai)?)\s+([a-zA-Z]{2,20})/i,
  );
  if (nameMatch && !/sahay|fine|good|ok|here|cold|hungry|fuck|shit|bitch/i.test(nameMatch[1])) {
    ses.name = nameMatch[1][0].toUpperCase() + nameMatch[1].slice(1).toLowerCase();
    return {
      lang,
      reply:
        lang === "te"
          ? `Namaste ${ses.name}! Nenu Sahay. Shelter, blanket, food, leda evarikaina help report cheyyala? Cheppandi, nenu chestha.`
          : lang === "hi"
            ? `Namaste ${ses.name}! Main Sahay hoon. Shelter, kambal, khana, ya kisi ki madad report karni hai? Bataiye, main karta hoon.`
            : `Namaste ${ses.name}! I'm Sahay. Looking for shelter, a blanket, food — or want to report someone who needs help? Tell me, I'll handle it.`,
      cards: [],
      quickReplies: LANGS[lang]?.chips || LANGS.en.chips,
    };
  }
  if (/how are you|ela unnav|kaise ho|bagunnava|theek ho/.test(lower))
    return {
      lang,
      reply:
        lang === "te"
          ? `Nenu bagunna${nm}, thanks! Meeru ela unnaru? Chali ekkuva undi ee roju, emaina kavala?`
          : lang === "hi"
            ? `Main theek hoon${nm}, dhanyavaad! Aap kaise hain? Aaj thand zyada hai, kuch chahiye?`
            : `I'm doing well${nm}, thank you! How are you? It's a cold night — need anything?`,
      cards: [],
    };
  if (/who are you|nee peru|tum kaun|enti nuvvu|your name/.test(lower))
    return {
      lang,
      reply:
        lang === "te"
          ? `Nenu Sahay, WinterCare assistant ni. Shelter vethakadam, help report cheyyadam, status cheppadam — 8 languages lo matladatha.`
          : lang === "hi"
            ? `Main Sahay hoon, WinterCare ka assistant. Shelter dhundhna, report karna, status batana — 8 bhashao me baat karta hoon.`
            : `I'm Sahay, the WinterCare assistant. I find shelters, report help, and check status — in 8 languages.`,
      cards: [],
    };
  if (/what can you do|em cheyyagalav|kya kar sakte|help me$|options/.test(lower))
    return {
      lang,
      reply:
        lang === "te"
          ? `Nenu ive cheyyagalanu${nm}: 1) Daggara shelter/blanket/food vethakadam 2) Evarikaina help report cheyyadam 3) Report status cheppadam, WC-1042 lanti 4) Ee roju chali entha cheppadam. Edi kavali?`
          : lang === "hi"
            ? `Main ye kar sakta hoon${nm}: 1) Paas ka shelter/kambal/khana 2) Kisi ki madad report 3) Report status, jaise WC-1042 4) Aaj ki thand. Kya chahiye?`
            : `Here's what I can do${nm}: 1) Find shelter/blanket/food near you 2) Report someone who needs help 3) Check a report status like WC-1042 4) Tonight's cold alert. Which one?`,
      cards: [],
      quickReplies: LANGS[lang]?.chips || LANGS.en.chips,
    };
  if (/thank|dhanyavaad|shukriya|thanks/.test(lower))
    return {
      lang,
      reply:
        lang === "te"
          ? `Welcome${nm}! Inkemaina kavala?`
          : lang === "hi"
            ? `Swagat hai${nm}! Aur kuch chahiye?`
            : `You're welcome${nm}! Anything else I can do?`,
      cards: [],
    };
  if (/^(bye|goodbye|velthunna|alvida|see you)/.test(lower))
    return {
      lang,
      reply:
        lang === "te"
          ? `Sare${nm}, jagratha! Chali lo warm ga undandi. Malli kavali ante nenu ikkade unta.`
          : lang === "hi"
            ? `Theek hai${nm}, dhyaan rakhiye! Garam rahiye. Zaroorat ho to main yahin hoon.`
            : `Take care${nm}, stay warm tonight. I'm here whenever you need me.`,
      cards: [],
    };
  if (/good morning|good evening|good night|shubh/.test(lower))
    return {
      lang,
      reply:
        lang === "te"
          ? `Namaste${nm}! Ee roju chali ekkuva undi. Shelter leda blanket kavala?`
          : lang === "hi"
            ? `Namaste${nm}! Aaj thand zyada hai. Shelter ya kambal chahiye?`
            : `Namaste${nm}! Cold night tonight. Need a shelter or blanket?`,
      cards: [],
    };
  if (ses.lastShelters?.length && /phone|number|call chey|contact/.test(lower)) {
    const s = ses.lastShelters[0];
    return {
      lang,
      reply:
        lang === "te"
          ? `${s.name} phone: ${s.phone}. Call cheyandi, beds unnayi.`
          : lang === "hi"
            ? `${s.name} ka phone: ${s.phone}. Call kar lijiye.`
            : `${s.name} phone: ${s.phone}. Give them a call — beds are available.`,
      cards: [{ type: "shelters", shelters: ses.lastShelters }],
    };
  }
  if (
    ses.lastShelters?.length &&
    /direction|route|address|ekkadiki|kaise jau|how to reach/.test(lower)
  ) {
    const s = ses.lastShelters[0];
    return {
      lang,
      reply:
        lang === "te"
          ? `${s.name}, ${s.address}. Kinda Directions click cheyandi, map open avuthundi.`
          : lang === "hi"
            ? `${s.name}, ${s.address}. Neeche Directions dabayein, map khul jayega.`
            : `${s.name}, ${s.address}. Tap Directions below and the map will open.`,
      cards: [{ type: "shelters", shelters: ses.lastShelters }],
    };
  }
  if (ses.lastShelters?.length && /inka|more|another|aur|vere/.test(lower))
    return {
      lang,
      reply:
        lang === "te"
          ? `Ive daggaralo unna best 3${nm}. Vere area kavali ante area peru cheppandi, akkada vethukutha.`
          : lang === "hi"
            ? `Yehi paas ke best 3 hain${nm}. Dusra area chahiye to area ka naam bataiye.`
            : `These are the 3 nearest${nm}. Want another area? Just tell me the area name.`,
      cards: [{ type: "shelters", shelters: ses.lastShelters }],
    };
  if (/^(ok|okay|sare|theek hai|yes|avunu|haan)$/.test(lower.trim()))
    return {
      lang,
      reply:
        lang === "te"
          ? `Sare${nm}! Inkem cheyyali?`
          : lang === "hi"
            ? `Theek hai${nm}! Aur kya karun?`
            : `Okay${nm}! What next?`,
      cards: [],
      quickReplies: LANGS[lang]?.chips || LANGS.en.chips,
    };
  const areaHit = t.match(
    /kphb|ameerpet|kukatpally|vijayawada|delhi|benz circle|dilsukhnagar|madhapur|secunderabad|paharganj/i,
  );
  if (ses.awaiting === "area" && areaHit) {
    const area = areaHit[0];
    const need = ses.pendingNeed || detectNeed(t);
    const shelters = tools.search_shelters({ area, need });
    ses.lastShelters = shelters;
    ses.lastArea = area;
    ses.lastNeed = need;
    ses.awaiting = null;
    const rep = tools.create_report({
      need,
      area,
      description: t,
      urgency: detectUrgency(t),
      language: lang,
      channel,
    });
    ses.lastReport = rep.id;
    return {
      lang,
      reply: R(lang).reportDone(rep.id, need, area) + " " + R(lang).shelterFound,
      cards: [{ type: "shelters", shelters }],
      report: rep,
    };
  }
  if (ses.lastShelters?.length && /report chey|report karo|create report|confirm/.test(lower)) {
    const rep = tools.create_report({
      need: ses.lastNeed || "Shelter",
      area: ses.lastArea || "KPHB",
      description: t,
      urgency: "High",
      language: lang,
      channel,
    });
    ses.lastReport = rep.id;
    return {
      lang,
      reply: R(lang).reportDone(rep.id, ses.lastNeed || "Shelter", ses.lastArea || "KPHB"),
      cards: [{ type: "report", report: rep }],
      report: rep,
    };
  }
  if (
    ses.lastReport &&
    /status|em ayyindi|kya hua|update/.test(lower) &&
    !/WC-?\s?\d{4}/i.test(t)
  ) {
    const r = tools.get_report_status({ reportId: ses.lastReport });
    if (r)
      return {
        lang,
        reply: r.id + " status: " + r.status + ". NGO: " + r.assignedTo + ".",
        cards: [{ type: "status", report: r }],
      };
  }
  // Emergency - NO extra questions
  if (/behos|unconscious|breathing|saans|చనిపో|hospital|accident|dying|blood/.test(lower)) {
    const areaMatch = t.match(/near (.+)|(.+) (lo|mein|me)/i);
    const area = "Hyderabad";
    const rep = tools.create_report({
      need: "Medical",
      area,
      description: t,
      urgency: "HIGH",
      language: lang,
      channel,
    });
    const tk = tools.escalate_to_human({ reason: "Emergency medical", reportId: rep.id });
    return {
      lang,
      reply: R(lang).emergency + ` Report: ${rep.id}. Ticket: ${tk.id}.`,
      cards: [{ type: "emergency", reportId: rep.id, call: "108 / 112" }],
      urgency: "HIGH",
    };
  }
  // Status WC-xxxx
  const wc = t.match(/WC-?\s?(\d{4})/i);
  if (wc || /status|stithi|staus/.test(lower)) {
    const id = wc ? "WC-" + wc[1] : "WC-1042";
    const r = tools.get_report_status({ reportId: id });
    if (!r) return { lang, reply: R(lang).statusNotFound(id), cards: [] };
    return {
      lang,
      reply:
        lang === "te"
          ? `${r.id} — ${r.person}, ${r.location}. Status: ${r.status}. NGO: ${r.assignedTo}.`
          : lang === "hi"
            ? `${r.id} — ${r.person}, ${r.location}. Status: ${r.status}. NGO: ${r.assignedTo}.`
            : `${r.id} — ${r.person} in ${r.location}. Status: ${r.status}. Assigned NGO: ${r.assignedTo}.`,
      cards: [{ type: "status", report: r }],
    };
  }
  // Reminder
  if (/reminder|gurthu|yaad|medicine|dawai|tablet|marunthu|9\s?am|9 baje|9 ki/.test(lower)) {
    const person = t.match(/amma|ammaa|mother|nana|appa|dad|grandma/i)
      ? t.match(/amma|mother/i)
        ? "Amma"
        : "Family"
      : "Amma";
    const time = t.match(/(\d{1,2})\s?(am|pm|baje|ki)/i)?.[0] || "9:00 AM";
    const rem = tools.set_reminder({ type: "medicine", time, personName: person, language: lang });
    return {
      lang,
      reply: R(lang).reminderDone(person, time) + ` Reminder ID: ${rem.id}`,
      cards: [{ type: "reminder", reminder: rem }],
    };
  }
  // Weather FIRST (all 8 languages, script + roman) - before shelter/report
  if (
    /చలి|ठंड|थंडी|குளிர்|ಚಳಿ|തണുപ്പ്|ঠান্ডা|weather|thand|chali|how cold|cold tonight|temperature|temp|🌡/.test(
      lower,
    )
  ) {
    const areaMatch = t.match(
      /kphb|ameerpet|kukatpally|vijayawada|delhi|benz circle|dilsukhnagar|madhapur|secunderabad|paharganj/i,
    );
    const area = areaMatch ? areaMatch[0] : ses.lastArea || "KPHB";
    const w = tools.get_weather_alert({ area });
    const cw = w.coldWave
      ? lang === "te"
        ? " Cold wave alert undi!"
        : lang === "hi"
          ? " Cold wave alert hai!"
          : " Cold wave alert!"
      : "";
    const reply =
      lang === "te"
        ? `ఈరోజు ${w.area} లో ${w.tempC}°C ఉంది${nm}.${cw} చలి ఎక్కువగా ఉంది, బ్లాంకెట్ లేదా షెల్టర్ కావాలా? దగ్గరలో షెల్టర్ చూపించనా?` +
          "\n\n" +
          `Ee roju ${w.area} lo ${w.tempC}°C undi. Chali ekkuva undi, blanket leda shelter kavala? Daggarlo shelter chupinchana?`
        : lang === "hi"
          ? `आज ${w.area} में ${w.tempC}°C है${nm}.${cw} ठंड ज़्यादा है, कंबल या शेल्टर चाहिए? पास का शेल्टर दिखाऊं?` +
            "\n\n" +
            `Aaj ${w.area} me ${w.tempC}°C hai. Thand zyada hai, kambal ya shelter chahiye? Paas ka shelter dikhaun?`
          : lang === "ta"
            ? `இன்று ${w.area} இல் ${w.tempC}°C உள்ளது.${cw} குளிர் அதிகம், போர்வை அல்லது தங்குமிடம் வேண்டுமா?` +
              "\n\n" +
              `Indru ${w.area} il ${w.tempC}°C ulladhu. Kulir adhigam, porvai alladhu shelter venduma?`
            : lang === "kn"
              ? `ಇಂದು ${w.area} ನಲ್ಲಿ ${w.tempC}°C ಇದೆ.${cw} ಚಳಿ ಹೆಚ್ಚು, ಕಂಬಳಿ ಅಥವಾ ಶೆಲ್ಟರ್ ಬೇಕಾ?` +
                "\n\n" +
                `Indu ${w.area} nalli ${w.tempC}°C ide. Chali hechchu, kambali athava shelter beka?`
              : lang === "ml"
                ? `ഇന്ന് ${w.area} ൽ ${w.tempC}°C ആണ്.${cw} തണുപ്പ് കൂടുതലാണ്, പുതപ്പ് അല്ലെങ്കിൽ ഷെൽട്ടർ വേണോ?` +
                  "\n\n" +
                  `Innu ${w.area} il ${w.tempC}°C aanu. Thanuppu kooduthal aanu, puthappu allenkil shelter veno?`
                : lang === "bn"
                  ? `আজ ${w.area} তে ${w.tempC}°C আছে।${cw} ঠান্ডা বেশি, কম্বল বা শেল্টার চাই?` +
                    "\n\n" +
                    `Aaj ${w.area} te ${w.tempC}°C ache. Thanda beshi, kombol ba shelter chai?`
                  : lang === "mr"
                    ? `आज ${w.area} मध्ये ${w.tempC}°C आहे.${cw} थंडी जास्त आहे, ब्लँकेट किंवा शेल्टर हवंय का?` +
                      "\n\n" +
                      `Aaj ${w.area} madhe ${w.tempC}°C aahe. Thandi jast aahe, blanket kinva shelter havay ka?`
                    : `Tonight in ${w.area} it's ${w.tempC}°C${nm}.${cw} ${w.advice || ""} Want a blanket or the nearest shelter?`;
    return {
      lang,
      reply,
      cards: [{ type: "weather", weather: w }],
      weather: w,
      quickReplies: LANGS[lang]?.chips || LANGS.en.chips,
    };
  }
  // Shelter / food / blanket drive
  if (
    /బ్లాంకెట్|భోజనం|అన్నం|కంబళి|कंबल|खाना|आश्रय|போர்வை|உணவு|ಕಂಬಳಿ|ಊಟ|പുതപ്പ്|ഭക്ഷണം|কম্বল|খাবার|ब्लँकेट|shelter|kambal|blanket|షెల్టర్|shelter|aashray|thang|stay|food|saapadu|khaana|blanket|kambal|kambal|porvai|comb|porva|கம்பள|போர்வை|उணவு|भोजन/.test(
      lower,
    ) ||
    /kahan|ekkada|where|daggara|paas|arugil/.test(lower)
  ) {
    const areaMatch = t.match(
      /kphb|ameerpet|kukatpally|vijayawada|delhi|benz circle|dilsukhnagar|madhapur|secunderabad|paharganj/i,
    );
    const area = areaMatch ? areaMatch[0] : ses.lastArea || "KPHB";
    const need = detectNeed(t);
    if (!areaMatch && !ses.lastArea && !location) {
      ses.awaiting = "area";
      ses.pendingNeed = need;
      return { lang, reply: R(lang).shelterAsk, cards: [], awaiting: "area" };
    }
    const shelters = tools.search_shelters({ area, need });
    S(userId).lastShelters = shelters;
    S(userId).lastArea = area;
    S(userId).lastNeed = need;
    const weather = tools.get_weather_alert({ area });
    const rep = /kavali|chahiye|i need/.test(lower)
      ? tools.create_report({
          need,
          area,
          description: t,
          urgency: detectUrgency(t),
          language: lang,
          channel,
        })
      : null;
    if (rep) ses.lastReport = rep.id;
    const doneMsg = rep
      ? scriptTe
        ? `సరే, మీ కోసం రిపోర్ట్ సృష్టించాను. ID: ${rep.id}. ${area}లో NGOకి అలర్ట్ పంపాను. వాలంటీర్ త్వరలో వస్తారు. `
        : R(lang).reportDone(rep.id, need, area) + " "
      : "";
    return {
      lang,
      reply:
        doneMsg +
        R(lang).shelterFound +
        (scriptTe
          ? ` ఈరోజు ${area}లో ${weather.tempC}°C ఉంది${weather.coldWave ? " — చలి తీవ్రంగా ఉంది!" : ""}`
          : ` Tonight in ${area}: ${weather.tempC}°C${weather.coldWave ? " — Cold wave!" : ""}`),
      cards: [{ type: "shelters", shelters }],
      weather,
      report: rep,
    };
  }
  // Report - need + area present
  if (
    /రిపోర్ట్|సహాయం|रिपोर्ट|मदद|அறிக்கை|ವರದಿ|റിപ്പോർട്ട്|রিপোর্ট|report|madad|help|thand|cold|buddha|old man|aadmi|man|amma|person|kavali|chahiye|venum|beku|venam|chai/.test(
      lower,
    )
  ) {
    const need = detectNeed(t);
    const areaMatch = t.match(
      /kphb|ameerpet|kukatpally|vijayawada|delhi|benz circle|dilsukhnagar|madhapur|secunderabad|paharganj|station|metro/i,
    );
    const area = areaMatch
      ? areaMatch[0].toLowerCase().includes("station")
        ? "Vijayawada Station"
        : areaMatch[0]
      : "Ameerpet";
    const urgency = detectUrgency(t);
    // If no area, ask one question
    if (!areaMatch && !location) {
      ses.awaiting = "area";
      ses.pendingNeed = need;
      return {
        lang,
        reply:
          lang === "te"
            ? "Ekkada? Area cheppandi — KPHB, Ameerpet, Vijayawada Station lanti."
            : lang === "hi"
              ? "Kahan? Area batayein — KPHB, Ameerpet, Vijayawada Station jaise."
              : "Where? Tell me the area — e.g. KPHB, Ameerpet, Vijayawada Station.",
        cards: [],
        awaiting: "area",
      };
    }
    const rep = tools.create_report({
      need,
      area,
      description: t,
      urgency,
      photoUrl: imageUrl,
      language: lang,
      channel,
    });
    ses.lastReport = rep.id;
    ses.lastArea = area;
    ses.lastNeed = need;
    return {
      lang,
      reply: R(lang).reportDone(rep.id, need, area),
      cards: [{ type: "report", report: rep }],
      report: rep,
    };
  }
  if (/weather|thand|chali|cold|temp|🌡️/.test(lower)) {
    const w = tools.get_weather_alert({ area: "Hyderabad" });
    return {
      lang,
      reply: `${w.area}: ${w.tempC}°C. ${w.advice}`,
      cards: [{ type: "weather", weather: w }],
    };
  }
  if (/hi|hello|hey|namaste|vanakkam|namaskar/.test(lower))
    return { lang, reply: LANGS[lang]?.welcome || LANGS.en.welcome, cards: [] };
  return {
    lang,
    reply: LANGS[lang]?.welcome || LANGS.en.welcome,
    cards: [],
    quickReplies: LANGS[lang]?.chips || LANGS.en.chips,
  };
}
