# WinterCare — Quantum X
Full project in `project/` (frontend + backend + aws). Submission plan in `submission-plan/`.

Run: backend `cd project/backend && npm install && npm run dev` | frontend `cd project/frontend && npm install && npm run dev`
Demo NGO login: ngo@wintercare.in / demo123
Demo flow: Home → Report Help → NGO Dashboard (Claim → Help On Way → Resolved) → Shelters → /aws-proof

## Team Quantum X
| Member | Role | Branch |
|---|---|---|
| Tondepu Venkatesh | Team Lead, Sahay Bot + Backend + AWS | venkatesh/backend |
| Peddigari Abhinav | Frontend, Translations + Mobile | abhinav/frontend |
| Pampari Nagaraju | NGO Dashboard + Maps | nagaraju/dashboard |
| Jayadhar | Docs + Testing | jayadhar/docs-testing |

## Features
- Sahay chatbot: pure script + roman para (Telugu/Telugish, Hindi/Hinglish and more), voice in/out
- Find Shelter with city filter, near-me location, Call / Directions
- Report Help with validation, NGO Dashboard claim to resolved flow
- Footer: cities, emergency 108/112, Sahay, Team Quantum X, Built on AWS

## Security
- Security headers, rate limit, XSS clean, report validation
- NGO login from env (see project/backend/.env.example), .env never committed
- npm audit: 0 vulnerabilities (frontend + backend)

## AWS
Bedrock, Translate, Rekognition, Comprehend, Polly, Transcribe, Location, SNS, SES, Lex, DynamoDB.
Mock / Web Speech fallback locally, set AWS keys in .env to switch Live. See /aws-proof and project/aws/.
