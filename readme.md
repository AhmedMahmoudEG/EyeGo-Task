## User Activity Logs Microservice

A microservice for collecting and processing user activity logs using
Node.js, Express, Kafka, MongoDB, Docker, Kubernetes, and Google Cloud.
The project follows Domain-Driven Design (DDD) principles.

# Task Idea

The service is responsible for:

- Receiving user activity events (login, view, click, etc.)
- Publishing them to Kafka as events
- Consuming and processing events from Kafka
- Storing processed logs in MongoDB
- Exposing REST APIs to fetch logs with:
  - Pagination
  - Filtering

# Tech Stack

- Node.js + Express
- Kafka (Redpanda Cloud)
- MongoDB Atlas
- Docker
- Kubernetes (GKE Autopilot)
- Google Cloud

# Architecture Overview

Flow:

- Client sends activity
- API publishes event to Kafka (Producer)
- Kafka delivers event to Consumer
- Consumer processes the event
- Data is stored in MongoDB
- REST API returns data to clients/dashboard

```bash
src/
 ├─ domain/
 │   └─ userLogs/
 │       └─ userLogs.js
 ├─ application/
 │   └─ processUserLogs.js
 ├─ infrastructure/
 │   ├─ db/
 │   │   ├─ models/
 │   │   └─ repositories/
 │   └─ kafka/
 │       ├─ kafkaProducer.js
 │       └─ kafkaConsumer.js
 ├─ interfaces/
 │   └─ http/
 │       ├─ controllers/
 │       └─ routes/
 ├─ app.js
 └─ server.js
```

# API Endpoints

- Send Activity (Kafka Producer)

```bash
POST /test-kafka

Body:

{
  "userId": "123",
  "action": "login",
  "details": "from mobile"
}
```

- Get Logs

```bash
GET /logs?userId=123&action=login&page=1&limit=10

Response:
{
  "total": 50,
  "page": 1,
  "limit": 10,
  "data": [...]
}
```

# Run Locally

```bash
npm install
npm start
```

- Requirements:

MongoDB Atlas connection
Kafka credentials (Redpanda Cloud)
config.env file

# Docker

```bash
docker build -t user-logs-task .
docker run -p 3000:3000 user-logs-task
```

# Kubernetes (GKE)

Image built and pushed using Google Cloud Build

Deployed with:
Deployment
Service
ConfigMap
Secret

```bash
kubectl apply -f k8s/
kubectl get pods
kubectl get svc
```
