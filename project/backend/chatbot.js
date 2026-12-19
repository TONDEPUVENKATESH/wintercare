// ============================================
// WinterCare - chatbot.js
// Chatbot entry - connects Sahay brain to server
// ============================================

// WinterCare Assistant - rule-based + AWS Bedrock-ready
// In production: replace reply() with Bedrock InvokeModel (Claude) via @aws-sdk/client-bedrock-runtime

// ----- reply -----
export function reply(text, lang = "en") {
  const t = (text || "").toLowerCase();
  const dict = {
    en: {
      greet:
        "Namaste! I'm WinterCare Assistant. I can help you report help, find a shelter, or check a report status. Type 'report', 'shelter', or 'status WC-1042'.",
      shelter:
        "Nearest shelters tonight: KPHB Night Shelter (18 beds left, 7 PM-7 AM), Ameerpet Warm Hall (9 left), Benz Circle Blanket Drive (6-10 PM). Want directions?",
      report:
        "To report: tap Report Help, add location + need (Blanket/Food/Shelter/Medical). No login needed. It takes 30 seconds and alerts NGOs via SNS.",
      status:
        "Share a Report ID like WC-1042 and I'll check its status. Or open NGO Dashboard to see the live timeline.",
      help: "I can help with: 1) Report help 2) Find shelter 3) Check status 4) Elderly check-in 5) Volunteer signup",
    },
    te: {
      greet:
        "Namaste! Nenu WinterCare Assistant. Nenu meeku sahayam report cheyadam, shelter vetakadam lo sahayam chesthanu. 'report', 'shelter' ani type cheyandi.",
      shelter:
        "Ee roju deggara shelters: KPHB Night Shelter (18 beds migilayi, 7 PM-7 AM), Ameerpet Warm Hall, Benz Circle Blanket Drive (6-10 PM).",
      report:
        "Report cheyadaniki: Report Help click chesi location + need ivvandi. Login avasaram ledu. 30 seconds lo NGOs ki alert velthundi.",
      status: "WC-1042 lanti Report ID ivvandi, nenu status choosthanu.",
      help: "Nenu ee vishayalalo sahayam chesthanu: Report, Shelter, Status, Elderly check-in, Volunteer",
    },
    hi: {
      greet:
        "Namaste! Main WinterCare Assistant hoon. Main aapko report, shelter khojne me madad kar sakta hoon. 'report' ya 'shelter' likhiye.",
      shelter:
        "Aaj raat najdeeki shelters: KPHB Night Shelter (18 beds bache), Ameerpet Warm Hall, Benz Circle Blanket Drive (6-10 PM).",
      report:
        "Report ke liye: Report Help dabayein, location + zaroorat likhein. Login ki zaroorat nahi. 30 second me NGO ko alert jayega.",
      status: "WC-1042 jaisa Report ID bhejein, main status bataunga.",
      help: "Main madad kar sakta hoon: Report, Shelter, Status, Elderly check-in, Volunteer",
    },
  };
  const d = dict[lang] || dict.en;
  if (t.includes("shelter") || t.includes("aashray") || t.includes("ashray")) return d.shelter;
  if (t.includes("report") || t.includes("sahayam") || t.includes("madad")) return d.report;
  if (t.includes("wc-") || t.includes("status") || t.includes("stithi")) return d.status;
  if (t.includes("hi") || t.includes("hello") || t.includes("namaste") || t.includes("hey"))
    return d.greet;
  return d.help;
}
