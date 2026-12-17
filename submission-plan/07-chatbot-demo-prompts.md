# Sahay Demo Prompts — Exact Script for 3-min Video

## Setup
Open site, Sahay button bottom-right. Language chips visible. Badge: Powered by Amazon Bedrock.

## Prompt 1 — Telugu Shelter (20 sec)
Type/speak: `కెపిహెచ్బి దగ్గర షెల్టర్ ఉందా?`
Expected: Sahay asks area (already KPHB) -> shows 3 shelter cards: KPHB Night Shelter 18 beds left, Ameerpet Warm Hall, Benz Circle Blanket Drive + Call / Directions + weather 11°C cold wave.
Judges notice: Reply in Telugu script, real seed data, cards not just text, distance + beds.

## Prompt 2 — Hindi Report (25 sec)
Type: `Mujhe ek kambal chahiye, main Ameerpet mein hoon`
Expected: Detects need=Blanket, area=Ameerpet, urgency Medium -> creates report -> Reply in Hinglish: Report ban gaya. ID: WC-104x. NGO ko alert bhej diya.
Judges notice: Auto-create via tool create_report, dashboard updates, SNS alert on /aws-proof.

## Prompt 3 — Teluglish Status (15 sec)
Type: `Bro WC-1042 status enti, NGO vachada?`
Expected: Fetches live status WC-1042, shows timeline New -> Claimed -> ... in Teluglish, assigned NGO.
Judges notice: Same brain, code-mix detection, live DB not hardcoded.

## Prompt 4 — Tamil Food (15 sec)
Type: `எனக்கு அருகில் உணவு கிடைக்குமா?`
Expected: Reply in Tamil, shows Warm Food shelters (Governorpet Food Point etc.) with distance.
Judges notice: Tamil script reply, not English.

## Prompt 5 — English Medical Emergency (20 sec)
Type: `Report an old man near Vijayawada station, needs medical help urgently`
Expected: need=Medical, urgency HIGH, creates report, shows Rekognition tags + Comprehend HIGH, escalate if breathing keywords.
Judges notice: Tool calling + AI urgency.

## Prompt 6 — Voice Telugu (20 sec)
Tap mic, speak: `Naaku blanket kavali`
Expected: Web Speech transcribes (Transcribe fallback) -> bot replies by voice in Telugu + text. Tap speaker on any bot message to hear Polly/Web Speech.
Judges notice: Voice in/out, same language.

## WhatsApp / Telegram Demo (15 sec)
Show simulated WhatsApp in dashboard OR ngrok webhook: send ` /shelter KPHB` on WhatsApp -> same reply + cards. Telegram: `/status WC-1042`.
Judges notice: One brain, 4 channels.

## AWS Proof (20 sec)
Open /aws-proof: Bedrock, Translate, Rekognition, Comprehend, Polly, Transcribe, Location, SNS, SES, Lex, DynamoDB — each with Mock/Live, last call, sample I/O.

## Fail-safe
If no AWS keys: everything still works via Mock. Say on camera: 'Mock fallback, Bedrock-ready — same tools, same replies.'
