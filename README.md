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
```
cd frontend
# create frontend/.env containing: VITE_API_URL=http://localhost:5000/api/v1
npm install
npm run dev      # http://localhost:5173 (backend must be running)
npm run build    # production build, shows the AgentPanel chunk
```
Agent login (seeded): `agent@swiftparcel.com` / `agent123`.

## Richardson Maturity Model
**Level 2.** Resources have their own URLs (`/hubs`, `/parcels`) and use proper HTTP verbs and status codes (201, 400, 401, 403, 404, 409).
It is not Level 3 because responses carry no hypermedia links (HATEOAS).

## Bundle size (Task 2)
Main JS bundle from `npm run build`:

| Build | Main JS bundle (kB) |
|---|---|
| Before lazy loading (static `AgentPanel` import) | _fill in_ |
| After lazy loading (`React.lazy` + `Suspense`) | _fill in_ |

AgentPanel is emitted as its own chunk and is downloaded only when `/agent` is opened (see screenshots).

## Cache timings (Task 5)
_Added in Phase 3._

## Scaling analysis (Task 5)
_Added in Phase 3._

## Error-mapping evidence (Task 4)
_Added in Phase 3 (screenshots of 400 / 409 responses)._
