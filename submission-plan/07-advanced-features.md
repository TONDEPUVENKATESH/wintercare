# Advanced Features — v2

## UI/UX Graceful Upgrade
- Warm gradient hero (soft cream, NOT purple/blue), soft shadows, hover lift, focus rings, smooth transitions
- Language switcher: English / Telugu / Hindi on every page (i18n.json)
- Chatbot floating button on all pages, quick chips, language-aware replies
- Empty states, loading states, success states with human copy
- Mobile-first: big tap targets, sticky Report button

## Chatbot
- Frontend: components/Chatbot.jsx + LanguageSwitcher.jsx
- Backend: POST /api/chat, chatbot.js rule engine + Bedrock-ready
- Try: 'Find shelter near me', 'How to report?', 'Status WC-1042'

## AWS Advanced
- See aws/ADVANCED.md, bedrock-chatbot.md, ses-template.html, cloudwatch-alarms.md
- EventBridge daily check-in, SES family alerts, WAF, PITR, Secrets Manager

## Backend Advanced
- GET /api/analytics, /api/volunteers, /api/i18n/:lang, POST /api/chat, /api/upload/presigned, /api/checkins/:name
- Validation, JSON fallback + DynamoDB design preserved

## Test Plan v2
1. Switch language to Telugu → hero + chatbot change
2. Chatbot → ask shelter, report, WC-1042
3. Report → check /api/analytics updated
4. Dashboard → claim → resolved
5. /aws-proof → last SNS alert
