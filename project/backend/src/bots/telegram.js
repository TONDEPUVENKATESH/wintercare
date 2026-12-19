// ============================================
// WinterCare - telegram.js
// Telegram bot connector
// ============================================

import { handleMessage } from "./brain.js";
export async function telegramWebhook(req, res) {
  try {
    const msg = req.body?.message || {};
    const text = msg.text || msg.caption || "";
    const userId = String(msg.from?.id || "telegram-user");
    let location = null,
      imageUrl = "";
    if (msg.location) location = { lat: msg.location.latitude, lng: msg.location.longitude };
    if (msg.photo) imageUrl = "telegram-photo";
    const out = await handleMessage({ userId, channel: "telegram", text, location, imageUrl });
    // Prod: POST https://api.telegram.org/bot<TOKEN>/sendMessage {chat_id, text}
    return res.json({
      chat_id: msg.chat?.id,
      reply: out.reply,
      cards: out.cards,
      note: "Demo: set TELEGRAM_BOT_TOKEN + webhook to send real Telegram messages.",
    });
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
