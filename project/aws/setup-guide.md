# AWS Setup Guide — Sahay
1. AWS account, region ap-south-1. IAM role for Lambda with Bedrock, Translate, Rekognition, Comprehend, Polly, Transcribe, Location, SNS, SES, DynamoDB, S3.
2. Enable Bedrock model access: Claude 3.5 Sonnet / Nova Pro in Bedrock console.
3. DynamoDB tables: Reports, Shelters, Users, Chats, Reminders (PAY_PER_REQUEST, GSI city+status).
4. S3: wintercare-frontend, wintercare-report-photos. CloudFront + WAF.
5. Cognito: wintercare-ngo-pool. SNS: wintercare-new-report-alerts. SES: verify sender email.
6. Lex: import aws/lex-bot.json (optional).
7. WhatsApp: Twilio sandbox join code OR Meta Cloud API — see README. Telegram: BotFather -> /newbot -> set webhook to https://<ngrok>/webhooks/telegram
8. ngrok: `ngrok http 4000` then set webhooks to https://<id>.ngrok-free.app/webhooks/whatsapp
9. OpenWeather: free key for cold-wave banner, temp <12C triggers alert.
