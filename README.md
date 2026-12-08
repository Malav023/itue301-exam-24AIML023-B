# SwiftParcel Courier Booking & Tracking System

MERN app: React (Vite) + Express + MongoDB (Mongoose).

## Setup
1. Copy `.env.example` to `backend/.env` and fill in values (never commit `.env`).
2. MongoDB: install MongoDB Community (or create a free Atlas cluster), then set `MONGO_URI`.
   Local default: `mongodb://127.0.0.1:27017/swiftparcel`.

## Run backend
```
cd backend
npm install
npm run seed     # 3 hubs (1 non-operational) + agent account agent@swiftparcel.com / agent123
npm start        # or: node server.js
npm test         # charge-rule self-check
```

## Run frontend
_Added in Phase 2._

## Richardson Maturity Model
**Level 2.** Resources have their own URLs (`/hubs`, `/parcels`) and use proper HTTP verbs and status codes (201, 400, 401, 403, 404, 409).
It is not Level 3 because responses carry no hypermedia links (HATEOAS).

## Bundle size (Task 2)
_Added in Phase 2._

## Cache timings (Task 5)
_Added in Phase 3._

## Scaling analysis (Task 5)
_Added in Phase 3._

## Error-mapping evidence (Task 4)
_Added in Phase 3 (screenshots of 400 / 409 responses)._
