// ============================================
// WinterCare - ChatCards.jsx
// Cards inside Sahay chat - shelter, weather, report cards
// ============================================

import React from "react";

// ----- ChatCards -----
export default function ChatCards({ card }) {
  if (!card) return null;
  if (card.type === "shelters")
    return (
      <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 6 }}>
        {card.shelters.map((s) => (
          <div
            key={s.id}
            style={{
              background: "#fff",
              border: "1px solid #E7E0D6",
              borderRadius: 8,
              padding: 10,
            }}
          >
            <b>{s.name}</b>
            <div style={{ fontSize: 12 }}>
              {s.distanceKm} km • {s.capacity - s.filled} beds left • {s.timings}
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
              <a
                href={`tel:${s.phone}`}
                style={{
                  background: "#14532D",
                  color: "#fff",
                  padding: "5px 9px",
                  borderRadius: 6,
                  fontSize: 12,
                }}
              >
                Call
              </a>
              <a
                href={
                  s.mapLink || `https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}`
                }
                target="_blank"
                rel="noreferrer"
                style={{
                  background: "#FAF7F2",
                  border: "1px solid #E7E0D6",
                  padding: "5px 9px",
                  borderRadius: 6,
                  fontSize: 12,
                }}
              >
                Directions →
              </a>
            </div>
          </div>
        ))}
      </div>
    );
  if (card.type === "report")
    return (
      <div
        style={{
          marginTop: 6,
          background: "#fff",
          border: "1px solid #E7E0D6",
          borderRadius: 8,
          padding: 10,
        }}
      >
        <b>Report {card.report.id}</b>
        <div style={{ fontSize: 12 }}>
          {card.report.need} • {card.report.location} • {card.report.status}
        </div>
        <div style={{ fontSize: 11, color: "#78716C" }}>
          Rekognition: person, outdoor, night • Comprehend urgency:{" "}
          {card.report.comprehend?.urgency || "HIGH"}
        </div>
      </div>
    );
  if (card.type === "status")
    return (
      <div
        style={{
          marginTop: 6,
          background: "#fff",
          border: "1px solid #E7E0D6",
          borderRadius: 8,
          padding: 10,
        }}
      >
        <b>
          {card.report.id} — {card.report.status}
        </b>
        <div style={{ fontSize: 12 }}>
          NGO: {card.report.assignedTo}
          <br />
          Timeline: {card.report.timeline?.map((t) => t.status).join(" → ")}
        </div>
      </div>
    );
  if (card.type === "reminder")
    return (
      <div
        style={{
          marginTop: 6,
          background: "#fff",
          border: "1px solid #E7E0D6",
          borderRadius: 8,
          padding: 10,
        }}
      >
        <b>Reminder {card.reminder.id}</b>
        <div style={{ fontSize: 12 }}>
          {card.reminder.personName} • Daily {card.reminder.time}
        </div>
      </div>
    );
  if (card.type === "emergency")
    return (
      <div
        style={{
          marginTop: 6,
          background: "#FEE2E2",
          border: "1px solid #FCA5A5",
          borderRadius: 8,
          padding: 10,
        }}
      >
        <b>Emergency — Call 108 / 112 now</b>
        <div style={{ fontSize: 12 }}>Report {card.reportId} created. NGO alerted.</div>
        <a
          href="tel:108"
          style={{
            display: "inline-block",
            marginTop: 6,
            background: "#DC2626",
            color: "#fff",
            padding: "6px 12px",
            borderRadius: 6,
            fontSize: 13,
          }}
        >
          Call 108
        </a>
      </div>
    );
  if (card.type === "weather")
    return (
      <div
        style={{
          marginTop: 6,
          background: "#fff",
          border: "1px solid #E7E0D6",
          borderRadius: 8,
          padding: 10,
        }}
      >
        <b>
          {card.weather.area}: {card.weather.tempC}°C
        </b>
        <div style={{ fontSize: 12 }}>{card.weather.advice}</div>
      </div>
    );
  return null;
}
