# Fitness Challenge Tracker API

Simple REST API to track fitness challenges. Follows an MVC structure with JWT authentication.

Setup

1. Copy `.env.example` to `.env` and fill values.
2. Install dependencies:

```bash
npm install express mongoose dotenv bcryptjs jsonwebtoken cors
npm install --save-dev nodemon
```

3. Run in development:

```bash
npm run dev
```

API Endpoints

- POST /api/auth/register
- POST /api/auth/login
- POST /api/challenges (protected)
- GET /api/challenges (protected)
- GET /api/challenges/:id (protected)
- PUT /api/challenges/:id (protected)
- DELETE /api/challenges/:id (protected)
