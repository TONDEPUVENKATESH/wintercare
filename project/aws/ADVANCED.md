# Advanced AWS — WinterCare

## Production Architecture
Browser → CloudFront (WAF) → S3 Frontend | API Gateway (Cognito Authorizer) → Lambda (Express) → DynamoDB (Reports/Shelters/Users, GSI city+status) → S3 Photos (presigned) + SNS (NGO alerts) + SES (family email) + Bedrock (Chatbot) + Cognito (NGO pool) + CloudWatch (logs/alarms) + EventBridge (daily check-in cron 8 AM) + Secrets Manager.

## New in v2
- Bedrock chatbot: `backend/chatbot.js` — rule engine locally, Bedrock Claude in prod (see aws/bedrock-chatbot.md)
- EventBridge: daily elderly check-in reminder, missed → SNS to family
- SES: family alert email template in aws/ses-template.html
- WAF + CloudFront OAC, S3 versioning, DynamoDB PITR, CloudWatch alarms (5xx > 5%)
- i18n: en/te/hi via /api/i18n/:lang, LanguageSwitcher in frontend
- Analytics: /api/analytics — byStatus/byNeed/byCity, resolvedRate, avgResponseMinutes
- Volunteers: /api/volunteers, Check-ins: POST /api/checkins/:name
- Presigned upload: POST /api/upload/presigned

## Deploy checklist
See aws/setup-steps.md + aws/screenshots-checklist.md. Never commit AWS keys. Use IAM roles, env vars, Secrets Manager.
