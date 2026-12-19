// ============================================
// WinterCare - whatsapp.js
// WhatsApp bot connector
// ============================================

import { handleMessage } from "./brain.js";
// Twilio format: From, Body, MediaUrl0, Latitude, Longitude | Meta format: entry[0].changes[0].value.messages[0]
export async function whatsappWebhook(req, res) {
  try {
    const b = req.body || {};
    let text = "",
      userId = "whatsapp-user",
      imageUrl = "",
      location = null;
    if (b.Body) {
      text = b.Body;
      userId = b.From || userId;
      imageUrl = b.MediaUrl0 || "";
      if (b.Latitude) location = { lat: parseFloat(b.Latitude), lng: parseFloat(b.Longitude) };
    } else if (b.entry) {
      const m = b.entry[0]?.changes?.[0]?.value?.messages?.[0];
      text =
        m?.text?.body || m?.location
          ? `Location: ${m.location?.latitude},${m.location?.longitude}`
          : "";
      userId = m?.from || userId;
      if (m?.image) imageUrl = "whatsapp-image";
      if (m?.location) location = { lat: m.location.latitude, lng: m.location.longitude };
    }
    const out = await handleMessage({ userId, channel: "whatsapp", text, location, imageUrl });
    // Prod: send via Twilio / Meta API. Demo: return reply JSON (Twilio TwiML compatible)
    if (req.headers["content-type"]?.includes("x-www-form-urlencoded"))
      return res.type("text/xml").send(`<Response><Message>${out.reply}</Message></Response>`);
    return res.json({
      to: userId,
      reply: out.reply,
      cards: out.cards,
      note: "Demo: connect Twilio/Meta to send real WhatsApp. See README WhatsApp setup.",
    });
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
