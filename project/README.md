# WinterCare — Team Quantum X | Winter Hacks, Bharat Builds Tour

Someone near you is cold tonight. Report in 30 seconds. An NGO acts.

## Demo login (NGO)
Email: ngo@wintercare.in / Password: demo123

## Run locally (no AWS keys needed — JSON fallback)
Backend: `cd project/backend && npm install && npm run dev` → http://localhost:4000
Frontend: `cd project/frontend && npm install && npm run dev` → http://localhost:5173

## Demo flow (3 min)
1. Home → see live stats
2. Report Help → submit Blanket report in KPHB → note new WC- ID
3. NGO Dashboard → login demo → search new report → Open → Claim → Help On Way → Resolved
4. Shelters → filter Hyderabad → see KPHB 42/60 filled, map
5. /aws-proof → show S3, Lambda, DynamoDB, SNS, Cognito + last SNS alert

## AWS
See `aws/architecture.md`, `aws/serverless.yml`, `aws/setup-steps.md`. Frontend: S3+CloudFront. Backend: Lambda+API Gateway. DB: DynamoDB. Photos: S3 presigned. Alerts: SNS. Auth: Cognito.

## Screenshots
[Home](docs/screenshot-home.png)
[Dashboard](docs/screenshot-dashboard.png)
[AWS Proof](docs/screenshot-aws-proof.png)


## Advanced v2
- Chatbot: floating WinterCare Assistant (EN/TE/HI), POST /api/chat
- Languages: English, Telugu, Hindi — LanguageSwitcher + /api/i18n/:lang
- AWS Advanced: Bedrock, EventBridge, SES, WAF, CloudWatch — see aws/ADVANCED.md
- Analytics, Volunteers, Presigned upload, Check-ins — see submission-plan/07-advanced-features.md


## Sahay — Multilingual AI Assistant (NEW)
- Web: Sahay button bottom-right, 8 languages, voice mic + speaker, cards in chat
- WhatsApp: POST /webhooks/whatsapp (Twilio + Meta) | Telegram: POST /webhooks/telegram
- Voice: Web Speech fallback, Prod Transcribe + Polly — see src/bots/voice.js
- Brain: src/bots/brain.js, tools.js, language.js | Tools: search_shelters, create_report, get_report_status, find_blanket_drive, set_reminder, escalate_to_human, get_weather_alert
- Demo prompts: submission-plan/07-chatbot-demo-prompts.md
- WhatsApp setup: Twilio sandbox: join code from Twilio console -> send to +14155238886 -> set webhook to https://<ngrok>/webhooks/whatsapp | Telegram: BotFather /newbot -> set webhook to https://<ngrok>/webhooks/telegram | ngrok: `ngrok http 4000`
- .env.example: AWS_REGION, BEDROCK_MODEL_ID, TWILIO_*, TELEGRAM_BOT_TOKEN, OPENWEATHER_API_KEY
