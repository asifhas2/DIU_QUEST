# DIU QUEST v2.0
> **Gamified Multi-Campus Exploration & Orientation RPG Progressive Web App (PWA)**  
> Built for Daffodil International University (DIU) freshers, students, and administration.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61dafb.svg)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-black.svg)](https://threejs.org/)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-green.svg)](https://leafletjs.com/)
[![Express](https://img.shields.io/badge/Express-4.21-lightgrey.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg)](https://www.mongodb.com/atlas)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 🌟 Executive Summary

**DIU QUEST** turns university orientation at Daffodil Smart City into an immersive real-world RPG. Rather than handing freshers a static PDF handbook or dry map, DIU QUEST empowers new students to physically and intellectually explore their campus through gamified quests, discovery passports, real-time Fog of War clearance, interactive 3D milestones, and friendly departmental competition.

Every XP point, badge, and milestone is governed by a **server-authoritative engine** that enforces strict anti-cheat, quiz attempt limits with cooldowns, clue hint deductions, SHA-256 hashed QR tokens, foreground geofence validation, and auditable XP ledgers.

---

## 🏗️ Architectural Overview & Technical Stack

```
                               ┌──────────────────────────────────────────────────┐
                               │           CLIENT (Progressive Web App)           │
                               │  React 18 + Vite + TypeScript + Tailwind CSS     │
                               │  shadcn/ui + Leaflet + React Three Fiber (R3F)   │
                               │  Service Worker Shell + Offline Clue Cache       │
                               └─────────────────────────┬────────────────────────┘
                                                         │
                                        HTTPS / REST API │ (JSON + Bearer JWT)
                                                         ▼
                               ┌──────────────────────────────────────────────────┐
                               │             SERVER (Node.js + Express)           │
                               │  TypeScript + Zod Schemas + Asia/Dhaka Clocks    │
                               │  Firebase Admin SDK (Auth & Institutional Badge) │
                               │  RBAC Middleware (Student / Admin / Super Admin) │
                               │  Balanced Anti-Cheat + 10 req/min Rate Limiting  │
                               └─────────────────────────┬────────────────────────┘
                                                         │
                                       Mongoose ODM (TLS)│ (16 Collections)
                                                         ▼
                               ┌──────────────────────────────────────────────────┐
                               │              MONGODB ATLAS CLUSTER               │
                               │  Unique / Compound Indexes (Zero Duplicate XP)   │
                               │  Immutable Auditable XP Ledger & Audit Logs      │
                               │  Soft-Archive Flags (Non-Destructive Deletes)    │
                               └──────────────────────────────────────────────────┘
```

### Core Technologies
- **Frontend App**: React 18, TypeScript, Vite 5, Tailwind CSS, Lucide Icons, `html5-qrcode` scanner.
- **Interactive Campus Diorama**: Three.js & React Three Fiber (WebGL with Draco mesh decompression and responsive non-WebGL 2.5D SVG fallback).
- **Campus Mapping Engine**: Leaflet with Carto Dark tiles, custom illustrated canvas overlay (`L.imageOverlay`), Fog of War circular canvas masking, and landmark detail sheets.
- **Backend API**: Node.js, Express, TypeScript, Zod request validation, cryptographic SHA-256 hashing.
- **Database & Auditing**: MongoDB Atlas with 16 collections, compound/unique indexes, auditable `xpTransactions` ledger, and immutable `auditLogs`.
- **Identity & RBAC**: Firebase Admin SDK token verification with `@diu.edu.bd` verified badge automation and role-based guards (`student`, `campus_admin`, `super_admin`).
- **Resilience & PWA**: `vite-plugin-pwa` precaching static shell assets + client-side active clue caching for intermittent campus Wi-Fi.

---

## 🎮 Game Economy & Anti-Cheat Rules

All gameplay rules are enforced strictly on the server:
1. **Dynamic Leveling Curve**:  
   $$\text{Level Threshold} = \text{round}(100 \times L^{1.5})$$
   - Level 1: 0 XP
   - Level 2: 100 XP
   - Level 3: 383 XP
   - Level 4: 903 XP
2. **Concurrency Limit**: Students may maintain at most **3 concurrent active quests** (`MAX_CONCURRENT_ACTIVE_QUESTS = 3`). Accepting a 4th returns `409 Conflict`.
3. **Quiz Attempt Safeguards**: 3 consecutive wrong quiz submissions trigger an authoritative **5-minute cooldown** (`429 Too Many Requests`) with live countdown timers.
4. **Hint Penalty Transparency**: Unlocking a step hint incurs an exact **10% deduction** from the final mission XP reward, transparently audited in the XP ledger.
5. **Idempotent Rewards**: Unique compound indexes on `(userId, missionId, cycleKey)` guarantee that double-clicking or replaying completion requests **never awards duplicate XP**.
6. **QR Anti-Cheat**: Tokens are stored strictly as SHA-256 hashes (never raw secrets in public APIs). Single-use tokens expire immediately; revoked checkpoints are blocked; remote scans (>50m) fail the soft GPS cross-check.
7. **Foreground Geolocation**: On-site arrival requires students to be within a 30m circular geofence (`POST /api/locations/:id/verify-proximity`). Accessible alternatives are available without penalty.
8. **Timezone Authority**: Daily mission resets operate on `Asia/Dhaka` (UTC+6) standard time.

---

## 🚀 Quickstart & Local Setup

### Prerequisites
- **Node.js** v20.x or v22.x
- **npm** v10.x
- **MongoDB Atlas** database connection string (or local MongoDB 6+)

### 1. Repository Installation
```bash
# Clone the repository
git clone https://github.com/your-org/diu-quest.git
cd diu-quest

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Environment Configuration
Create `.env` files in both `server/` and `client/` directories using the provided templates:

**`server/.env`**:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/diu_quest?retryWrites=true&w=majority
CORS_ORIGIN=http://localhost:5173
QR_HASH_SALT=diu_quest_salt_2026
ENABLE_DEMO_MODE=true
DEMO_STUDENT_EMAIL=student@demo.diu.edu.bd
DEMO_ADMIN_EMAIL=admin@demo.diu.edu.bd
INITIAL_SUPER_ADMIN_EMAIL=superadmin@demo.diu.edu.bd
```

**`client/.env`**:
```env
VITE_API_URL=http://localhost:5000/api
VITE_ENABLE_DEMO_MODE=true
```

### 3. Idempotent Database Seeding
Populate the complete DIU QUEST universe (Campus, 5 Locations, Chapter 1 Freshers' Pack, 5 Badges, 5 Roadmap Nodes, 3 Demo Roles, and active QR Checkpoints) with a single command:

```bash
cd server
npm run seed
```

### 4. Running the Development Servers
Start both backend and frontend development servers:

```bash
# In Terminal 1 (Backend API on http://localhost:5000)
cd server
npm run dev

# In Terminal 2 (Client PWA on http://localhost:5173)
cd client
npm run dev
```

Visit **`http://localhost:5173`** in your browser.

---

## 🧪 Comprehensive Automated QA Test Suite

DIU QUEST includes a unified master integration test runner covering all 11 critical acceptance criteria and 64 strict assertions:

```bash
cd server
npx tsx src/scripts/testMilestone9Master.ts
```

### What the Master Test Runner Verifies:
| Suite | Scope Verified | Authoritative Expected Outcome |
| :--- | :--- | :--- |
| **1. Auth & Verification** | User sync & `@diu.edu.bd` email detection | Institutional badge awarded automatically; starts Level 1 |
| **2. Concurrency Limit** | Accept 4th active quest | Rejects with `409 Conflict` & concurrency explanation |
| **3. Quiz Cooldown** | 3 consecutive wrong answers | Step locked with 5-minute cooldown (`429 Too Many Requests`) |
| **4. Hint Deduction** | Unlocking clue hint | Authoritatively records 10% penalty in attempt |
| **5. XP Idempotency** | Double-submit completion API | Exactly 1 completion & 1 XP ledger entry (Zero duplicate XP) |
| **6. Leveling Math** | Dynamic level progression | Exactly tracks $\text{round}(100 \times L^{1.5})$ |
| **7. QR Anti-Cheat** | Replay & revocation guards | Valid token verifies; replayed/revoked tokens rejected |
| **8. Proximity Check** | 30m geofence & 50m soft GPS | Remote scans (>30m) fail; on-site coordinates pass |
| **9. RBAC Barrier** | Student visiting `/api/admin/*` | Student blocked with `403 Forbidden`; Admin passes |
| **10. Privacy & Deletion** | Self-service `DELETE /api/me` | Soft-deletes user; anonymizes PII to `ExExplorer_xxxxx` |
| **11. Demo Simulation** | Mock GPS / QR trigger | Returns `isSimulated: true`; logs `[DEMO SIMULATION]` to audit |

---

## ⏱️ 2–5 Minute Judge Demo Script

> **Note for Evaluators:**  
> The built-in **Judge Demo Simulation Mode** enables a comprehensive, live demonstration of real-world GPS geofencing and QR checkpoint scanning without requiring physical walking across campus during your presentation.

```
0:00 - 0:30 ── Hook & Onboarding:
              Open http://localhost:5173. Showcase the responsive Midnight Navy / Quest Lime
              game shell. Point out the verified DIU student badge and the active campus selector
              (Daffodil Smart City).

0:30 - 1:15 ── Campus Map & Fog of War:
              Tap 'Campus Map & Fog'. Demonstrate the dark Carto tiles, custom illustrated
              campus overlay, and Fog of War covering undiscovered campus sectors. Tap a landmark
              pin (DIU Central Library) to show its detail sheet, safety notes, and passport trivia.

1:15 - 2:00 ── Quest Board & Server Concurrency:
              Navigate to 'Quest Board'. Accept '02. The Knowledge Hunter'. Demonstrate the
              active quest counter (1/3 active). Show that students can juggle up to 3 quests
              simultaneously, but the 4th is strictly blocked by the server.

2:00 - 2:45 ── Solving Quizzes & Balanced QR Anti-Cheat:
              Open the active mission modal. Intentionally submit an incorrect quiz answer to
              demonstrate the live attempt counter (2 remaining). Then select the correct answer.
              Tap 'Simulate QR Checkpoint Arrival' to demonstrate real-time server-side SHA-256
              token verification, +30 bonus XP award, and instant Fog of War clearing.

2:45 - 3:45 ── The Signature 3D Character Journey:
              Tap the center-highlighted '3D Journey Roadmap' tab. Watch the React Three Fiber
              3D Pathfinder mascot smoothly jog across the floating diorama island to the
              completed milestone, celebrate with an animated victory pose, and unlock the next node.
              Click the '2.5D Resilient View' button to show accessibility for low-power devices.

3:45 - 4:30 ── Discovery Passport & Leaderboard Derby:
              Navigate to 'Leaderboards'. Showcase individual rankings, Department Derby
              (CSE Tigers vs. SWE Knights), and Batch standings with authoritative tie-breakers.
              Open 'Passport & Profile' to show stamped landmark visits and shareable achievement cards.

4:30 - 5:00 ── Multi-Campus Admin Governance:
              Switch demo role to 'Admin' or navigate to 'Admin Preview'. Demonstrate the
              real-time Analytics dashboard, Location Manager, Mission Step Builder, Single-Use
              QR Generator, and immutable Audit Logs. Attempt an unauthorized action as student
              to showcase the impermeable 403 Forbidden RBAC barrier.
```

---

## 🚢 Production Deployment Guidelines

### 1. Frontend (Vercel)
1. Import repository on [Vercel](https://vercel.com).
2. Set Root Directory to `client`.
3. Set Framework Preset to `Vite`.
4. Configure Environment Variables:
   - `VITE_API_URL`: `https://your-backend-api.onrender.com/api`
   - `VITE_ENABLE_DEMO_MODE`: `false` (in true production)
   - `VITE_FIREBASE_API_KEY`, etc. (from Firebase Console).
5. Deploy. Vercel automatically deploys with HTTPS and service worker caching.

### 2. Backend (Render / Railway / Fly.io)
1. Create a new Web Service pointing to `server/`.
2. Build Command: `npm install && npm run build`
3. Start Command: `npm run start`
4. Set Environment Variables:
   - `NODE_ENV`: `production`
   - `PORT`: `5000` (or host assigned)
   - `MONGODB_URI`: Production MongoDB Atlas URI with TLS.
   - `CORS_ORIGIN`: `https://your-frontend.vercel.app`
   - `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`.
   - `QR_HASH_SALT`: 64-character random cryptographic secret.
   - `ENABLE_DEMO_MODE`: `false` (in true production).

### 3. DIU Campus Official Data Integration Checklist
Before launching for the official student orientation intake:
- [ ] Verify precise latitude/longitude coordinates of newly built campus structures with DIU Engineering/Estate department.
- [ ] Replace demo QR checkpoints with physical laminated UV-resistant QR plaques affixed to building entrances.
- [ ] Connect production Firebase Auth with DIU Google Workspace SAML/OAuth to enforce verified `@diu.edu.bd` institutional emails.
- [ ] Schedule automatic daily database backups on MongoDB Atlas.

---

## 📄 License & Intellectual Property

Developed for the Daffodil International University (DIU) Hackathon.  
Licensed under the [MIT License](LICENSE).
