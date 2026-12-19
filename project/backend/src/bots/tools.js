// ============================================
// WinterCare - tools.js
// Sahay tools - search shelters, create report, weather
// ============================================

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB = path.join(__dirname, "../../data.json");

// ----- loadDB -----
export function loadDB() {
  return JSON.parse(fs.readFileSync(DB, "utf-8"));
}

// ----- saveDB -----
export function saveDB(db) {
  fs.writeFileSync(DB, JSON.stringify(db, null, 2));
}

// ----- distanceKm -----
export function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371,
    dLat = ((lat2 - lat1) * Math.PI) / 180,
    dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return (2 * R * Math.asin(Math.sqrt(a))).toFixed(1);
}
const AREA_COORDS = {
  kphb: [17.493, 78.391],
  ameerpet: [17.437, 78.448],
  kukatpally: [17.484, 78.387],
  vijayawada: [16.506, 80.648],
  delhi: [28.643, 77.219],
  "benz circle": [16.506, 80.648],
  dilsukhnagar: [17.368, 78.524],
  madhapur: [17.448, 78.391],
  secunderabad: [17.433, 78.5],
  paharganj: [28.643, 77.219],
};

// ----- coordsForArea -----
export function coordsForArea(area = "") {
  const k = (area || "").toLowerCase();
  for (const key of Object.keys(AREA_COORDS)) if (k.includes(key)) return AREA_COORDS[key];
  return [17.385, 78.4867];
}

// ----- detectNeed -----
export function detectNeed(text = "") {
  const t = text.toLowerCase();
  if (/medical|hospital|behos|unconscious|breath|injured|doctor|చనిపో|aspatal/.test(t))
    return "Medical";
  if (/food|khaana|saapadu|bhojan|meal|hungry|ఆహారం|khana/.test(t)) return "Food";
  if (/shelter|aashray|stay|room|thang|thangum/.test(t)) return "Shelter";
  return "Blanket";
}

// ----- detectUrgency -----
export function detectUrgency(text = "") {
  const t = text.toLowerCase();
  if (
    /urgent|emergency|behos|unconscious|breath|shiver|very cold|చనిపో|dying|critical|thand me hai|shivering/.test(
      t,
    )
  )
    return "HIGH";
  if (/old|buddha|elderly|amma|old man|aged/.test(t)) return "HIGH";
  return "Medium";
}
export const tools = {
  search_shelters({ area = "", need = "" } = {}) {
    const db = loadDB();
    const [lat, lng] = coordsForArea(area);
    let list = db.shelters
      .map((s) => ({
        ...s,
        distanceKm: distanceKm(lat, lng, s.lat, s.lng),
        mapLink: `https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}`,
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);
    if (need === "Blanket") list = list.filter((s) => s.type !== "Warm Food");
    if (need === "Food") list = list.filter((s) => s.type === "Warm Food" || s.type === "Shelter");
    return list.slice(0, 3);
  },
  find_blanket_drive({ area = "" }) {
    const db = loadDB();
    const [lat, lng] = coordsForArea(area);
    return db.shelters
      .filter((s) => s.type === "Blanket Drive")
      .map((s) => ({ ...s, distanceKm: distanceKm(lat, lng, s.lat, s.lng) }))
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .slice(0, 3);
  },
  create_report({
    need = "Blanket",
    area = "Hyderabad",
    description = "",
    urgency = "Medium",
    photoUrl = "",
    reporterPhone = "",
    language = "en",
    channel = "web",
  } = {}) {
    const db = loadDB();
    const [lat, lng] = coordsForArea(area);
    const id = "WC-" + (1042 + db.reports.length);
    const report = {
      id,
      person: description?.slice(0, 40) || "Person in need",
      location: area,
      area,
      city: area.toLowerCase().includes("vijayawada")
        ? "Vijayawada"
        : area.toLowerCase().includes("delhi")
          ? "Delhi"
          : "Hyderabad",
      need,
      urgency: urgency === "HIGH" ? "Urgent" : urgency,
      status: "New",
      assignedTo: "Unassigned",
      phoneMasked: "+91 98XXX XXXXX",
      reporter: channel + " user",
      photo: photoUrl || "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=800&q=80",
      notes: description,
      description_original: description,
      description_en: description,
      language_detected: language,
      rekognitionTags: ["person", "outdoor", "night"],
      comprehend: { sentiment: "NEGATIVE - needs help", urgency },
      lat,
      lng,
      createdAt: new Date().toISOString(),
      timeline: [{ status: "New", at: new Date().toISOString(), by: "Sahay (" + channel + ")" }],
    };
    db.reports.unshift(report);
    db.lastSnsAlert = {
      at: new Date().toISOString(),
      message: `New ${need} report ${id} in ${area} via Sahay (${channel}). SNS sent to NGO volunteers.`,
    };
    saveDB(db);
    return report;
  },
  get_report_status({ reportId }) {
    const db = loadDB();
    const r = db.reports.find((x) => x.id === reportId.toUpperCase());
    if (!r) return null;
    return r;
  },
  set_reminder({ type = "medicine", time = "9:00 AM", personName = "Amma", language = "en" } = {}) {
    const db = loadDB();
    db.reminders = db.reminders || [];
    const rem = {
      id: "RM-" + (100 + db.reminders.length),
      type,
      time,
      personName,
      language,
      createdAt: new Date().toISOString(),
    };
    db.reminders.push(rem);
    saveDB(db);
    return rem;
  },
  escalate_to_human({ reason = "", reportId = "" } = {}) {
    const db = loadDB();
    db.tickets = db.tickets || [];
    const t = {
      id: "TK-" + (200 + db.tickets.length),
      reason,
      reportId,
      status: "Open - NGO will reply",
      createdAt: new Date().toISOString(),
    };
    db.tickets.push(t);
    saveDB(db);
    return t;
  },
  get_weather_alert({ area = "Hyderabad" } = {}) {
    const temp = area.toLowerCase().includes("delhi")
      ? 9
      : area.toLowerCase().includes("vijayawada")
        ? 14
        : 11;
    return {
      area,
      tempC: temp,
      coldWave: temp < 12,
      advice:
        temp < 12
          ? "Cold wave tonight. Please stay indoors, wear layers, drink warm water. NGOs have extra blankets."
          : "Cool night. Carry a light blanket if sleeping outside.",
    };
  },
};
