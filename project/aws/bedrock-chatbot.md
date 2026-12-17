# Bedrock Chatbot
Local: rule-based reply() in backend/chatbot.js.
Prod: AWS Bedrock InvokeModel with Claude, system prompt: 'You are WinterCare Assistant, kind, concise, for Indian winter help. Never give medical diagnosis. Always suggest calling NGO / 112 in emergencies. Answer in user's language (en/te/hi).'
Fallback: if Bedrock fails, use rule engine. Log to CloudWatch.
