# AWS Setup Steps
1. Create AWS account (Free Tier, ap-south-1).
2. S3: create wintercare-frontend + wintercare-report-photos, enable static hosting / CORS.
3. CloudFront: distribution pointing to frontend bucket.
4. DynamoDB: create Reports, Shelters, Users (PAY_PER_REQUEST).
5. Lambda + API Gateway: deploy backend (see serverless.yml).
6. SNS: create wintercare-new-report-alerts, subscribe NGO emails/phones.
7. Cognito: create wintercare-ngo-pool, add demo NGO user ngo@wintercare.in.
8. Seed DynamoDB from backend/data.json (script in README).
