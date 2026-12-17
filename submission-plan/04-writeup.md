# WinterCare — Submission Writeup (paste-ready)

## Problem
In winter, homeless people, elderly people living alone, and outdoor workers suffer cold waves. Help exists — shelters, NGOs, blanket drives — but nobody knows where it is, and nobody can report someone in need quickly.

## What we built
WinterCare is a web app where any citizen can report a person needing blanket / food / shelter / medical help in 30 seconds, no login needed, with location, photo and need type. NGOs/volunteers see all reports on a live dashboard + map, claim a request, and update status: New → Claimed → Help On Way → Resolved. Citizens can find nearby shelters, blanket drives and warm food points with distance, timings and capacity left. Family dashboards show elderly daily check-in alerts when missed.

## How AWS is used
Frontend hosted on S3 + CloudFront. Backend on Lambda + API Gateway. DynamoDB tables: Reports, Shelters, Users. S3 bucket wintercare-report-photos with presigned upload for report photos. SNS topic wintercare-new-report-alerts notifies NGOs on every new report. Cognito user pool wintercare-ngo-pool for NGO login. See /aws-proof in the app and aws/architecture.md in the repo.

## Challenges
Keeping the 4-day scope tight, making status updates feel live without over-engineering, and making the demo video show AWS, not just UI. We solved it by seeding realistic data, deploying early, and building the /aws-proof page for judges.

## What's next
SMS via SNS for families, volunteer routing by distance, NGO verification, and Telugu/Hindi language support.

## AI tools used
Meta AI for planning and code assistance, plus standard AI coding tools for boilerplate. All logic, seed data and UI decisions were reviewed by the team.

## Links
Repo: <paste public repo URL> | Demo video: <paste YouTube unlisted URL> | Live: <paste CloudFront URL>


## Sahay AI Layer
Sahay is a multilingual assistant (EN/HI/TE/TA/KN/ML/BN/MR) on web, voice, WhatsApp, Telegram with one brain. Bedrock (Claude/Nova) with tool calling: search_shelters, create_report, get_report_status, find_blanket_drive, set_reminder, escalate_to_human, get_weather_alert. Fallback mock brain so demo never fails. Translate auto-translates reports, Rekognition tags photos + blurs faces, Comprehend detects urgency, Polly/Transcribe for voice, Location for nearest shelter, SNS/SES for alerts.
