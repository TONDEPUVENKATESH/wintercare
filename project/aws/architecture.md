# WinterCare AWS Architecture

```mermaid
flowchart LR
  User[Citizen / NGO] --> CF[CloudFront]
  CF --> S3FE[S3 - Frontend]
  User --> APIGW[API Gateway]
  APIGW --> Lambda[Lambda - Express API]
  Lambda --> DDB[(DynamoDB: Reports, Shelters, Users)]
  Lambda --> S3P[S3 - wintercare-report-photos]
  Lambda --> SNS[SNS - new report alerts]
  Lambda --> Cognito[Cognito - NGO login]
```

## Tables
- Reports (id, person, location, city, need, urgency, status, assignedTo, lat, lng, createdAt)
- Shelters (id, name, city, capacity, filled, status, timings)
- Users (email, name, org, role)

## Deploy
1. `cd project/backend && npm install`
2. `cd ../frontend && npm install && npm run build`
3. Upload `frontend/dist` to S3, invalidate CloudFront.
4. Deploy backend with `serverless deploy` or SAM.
5. Create Cognito User Pool `wintercare-ngo-pool`, SNS topic `wintercare-new-report-alerts`.
