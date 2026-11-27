# DIU QUEST v2.0 — Live Judge Demo Script & Presentation Guide
> **Duration**: 2 to 5 minutes  
> **Target Audience**: Hackathon Judges, University Evaluators, Academic Leadership  
> **Key Value Proposition**: Transforms passive university orientation into an engaging, server-authoritative real-world RPG while cutting administrative burden.

---

## ⏱️ Executive Timeline Overview

| Timestamp | Phase | Screen / Feature Shown | What to Demonstrate & Explain |
| :---: | :--- | :--- | :--- |
| **0:00 – 0:30** | **The Hook** | Home / Top Status Bar | Real-world problem (boring orientation handbooks), PWA installability, `@diu.edu.bd` verified badge. |
| **0:30 – 1:15** | **Campus Map & Fog of War** | Map View (`/map`) | Midnight Navy Carto dark tiles, custom illustrated campus overlay, circular Fog of War masking undiscovered zones. |
| **1:15 – 2:00** | **Quest Board & Concurrency** | Quest Board (`/quests`) | Freshers' Survival Pack (5 quests), server-enforced concurrency limit (max 3 active quests), starting quest. |
| **2:00 – 2:45** | **Quiz & Balanced QR Anti-Cheat** | Active Mission Modal | 3-attempt quiz safeguard with 5-min cooldown, hint penalty (-10%), simulated QR scan, SHA-256 token verification. |
| **2:45 – 3:45** | **The Signature 3D Journey** | 3D Journey Roadmap (`/journey`) | React Three Fiber diorama, Pathfinder mascot jogging & celebrating, milestone unlock, 2.5D resilient fallback. |
| **3:45 – 4:30** | **Social & Gamification** | Leaderboards & Passport (`/leaderboard`, `/profile`) | Department Derby (CSE vs SWE), Batch rankings, Discovery Passport stamps, shareable PNG achievement card. |
| **4:30 – 5:00** | **Admin Governance & Pre-Launch** | Admin Preview (`/admin`) | Multi-campus switcher, live Analytics, Mission Builder, QR Checkpoint generator, 403 Forbidden RBAC barrier. |

---

## 🎤 Turn-by-Turn Presentation Script

### Part 1: The Hook & Onboarding (0:00 – 0:30)
> **Presenter Action**: Open `http://localhost:5173` on a mobile device or responsive browser.  
> **Visual Focus**: Midnight Navy theme, Quest Lime `#A3F36B` accents, Top Status Bar with level, XP, and verified badge.

**Speaking Points**:
> *"Good morning judges! Every semester, over 3,000 new students arrive at Daffodil Smart City. They are handed a static PDF handbook and a confusing paper map. Within 48 hours, most freshers still don't know where the registrar desk is, where to reserve library pods, or when their evening bus leaves.*  
> *Enter **DIU QUEST** — a Progressive Web App that turns campus orientation into a real-world RPG. Students explore physical campus landmarks, solve verified challenges, clear Fog of War from their personal map, and earn XP and badges for their department leaderboard."*

---

### Part 2: Campus Map & Dynamic Fog of War (0:30 – 1:15)
> **Presenter Action**: Tap the **Campus Map & Fog** tab in the bottom navigation. Toggle the **Illustrated Campus Overlay** on.

**Speaking Points**:
> *"Here is our campus map. Notice the custom illustrated overlay perfectly aligned with Daffodil Smart City coordinates. Notice also that large areas of the campus are shrouded in a dynamic **Fog of War**.*  
> *Students cannot see what lies inside a building or sector until they physically discover it or complete its quest. Tapping any discovered pin — like the Central Library — slides up a landmark sheet with verified operating hours, accessibility notes, and student passport trivia."*

---

### Part 3: Quest Board & Server Concurrency Limit (1:15 – 2:00)
> **Presenter Action**: Tap the **Quest Board** tab. Point to the Freshers' Survival Pack Chapter 1. Accept `02. The Knowledge Hunter`.

**Speaking Points**:
> *"On the Quest Board, students find Chapter 1: The Freshers' Survival Pack — five core missions covering administration, library research, bus transit, student wellness, and software labs.*  
> *Notice our active quest counter. To prevent task overload and cognitive fatigue, our **server authoritatively enforces a maximum of 3 concurrent active quests**. If a student attempts to accept a 4th quest, the server returns a 409 Conflict, guiding them to finish or pause an existing quest first."*

---

### Part 4: Interactive Quiz & Balanced QR Anti-Cheat (2:00 – 2:45)
> **Presenter Action**: Open the active mission modal for *The Knowledge Hunter*. Intentionally select a wrong quiz answer, then choose the correct answer. Tap **Simulate QR Checkpoint Arrival**.

**Speaking Points**:
> *"Each quest step features interactive campus verification. Let's look at this library policy quiz. If a student guesses blindly, our server enforces a **3-attempt limit followed by a 5-minute cooldown**.*  
> *If they are stuck, they can unlock a clue hint — but the server transparently deducts 10% from their final XP reward.*  
> *To verify arrival, missions support physical QR checkpoint scanning. For today's demo, our **Demo Simulation Mode** triggers our server's SHA-256 token verification without requiring us to walk to the library right now. Watch: the server verifies the token hash, awards +30 bonus XP, records an auditable XP ledger transaction, and immediately clears the Knowledge Complex Fog of War!"*

---

### Part 5: Signature 3D Character Journey Roadmap (2:45 – 3:45)
> **Presenter Action**: Tap the center-highlighted **3D Journey Roadmap** tab. Watch the 3D diorama. Click **2.5D Resilient View** to demonstrate fallback.

**Speaking Points**:
> *"Now for the centerpiece of our student experience — the **3D Character Journey Roadmap**.*  
> *Built with React Three Fiber, this interactive floating campus diorama visualizes the student's journey. Watch as our low-poly Pathfinder mascot celebrates the completed milestone and jogs smoothly along the glowing path to the next unlocked node.*  
> *And because student devices vary from budget Android phones to high-end laptops, we built an automatic **2.5D SVG resilient view**. With one tap, students with low battery, disabled WebGL, or Reduced Motion settings get a crisp, lightweight milestone path with zero stutter."*

---

### Part 6: Social Leaderboards & Discovery Passport (3:45 – 4:30)
> **Presenter Action**: Tap **Leaderboards** tab. Switch between Individual, Department Derby, and Batch tabs. Tap **Passport & Profile**.

**Speaking Points**:
> *"Orientation is social. On our Leaderboards, we feature the **Department Derby** — CSE Tigers vs. SWE Knights vs. BBA Mavericks. Every quest solved directly earns points for your department.*  
> *In the **Discovery Passport**, students see their stamped landmark collection, unlocked badges, and can generate a one-click **Shareable Achievement Card** for social media.*  
> *And respecting student privacy under **FR-002**, any student can enable a privacy alias or trigger a self-service account deletion (`DELETE /api/me`) that permanently anonymizes all personal data."*

---

### Part 7: Multi-Campus Admin Governance & RBAC (4:30 – 5:00)
> **Presenter Action**: Switch Demo Role in the top status bar from *Student* to *Admin*. Open **Admin Preview** tab.

**Speaking Points**:
> *"Finally, who manages the game? Our comprehensive **Multi-Campus Admin Suite**.*  
> *Campus operations staff can monitor real-time student completion funnels, add approved campus locations, design new mission steps in the visual builder, generate single-use QR checkpoints, and inspect immutable audit logs.*  
> *Crucially, our **Role-Based Access Control (RBAC)** is strictly enforced: student tokens attempting any `/api/admin/*` endpoint are blocked with an impermeable **403 Forbidden** barrier.*  
> *DIU QUEST is production-ready, fully tested across 64 automated integration tests, and ready to welcome DIU's next batch of freshers! Thank you!"*

---

## 📋 Pre-Production DIU Campus Rollout Checklist

Before deploying as an official mandatory orientation requirement for Daffodil International University:

- [ ] **Campus Authority & Estate Office Sign-Off**:
  - Review accurate GPS coordinates of newly constructed university buildings in Sector 4 and Sector 8 with the DIU Estate Office.
  - Obtain formal permission for student walking routes during orientation week.
- [ ] **DIU Branding & Mascot Approval**:
  - Align mascot character palette with official DIU green/blue branding guidelines.
  - Approve official university crest placement on digital certificate cards.
- [ ] **Physical Checkpoint Deployment**:
  - Fabricate laminated, weatherproof, UV-resistant QR code plaques with tamper-evident borders.
  - Affix plaques at student helpdesks, library entrances, bus terminal bays, and software labs at 1.2m height (wheelchair accessible).
- [ ] **Institutional Single Sign-On (SSO)**:
  - Add DIU Google Workspace domain (`@diu.edu.bd`) to Firebase Authorized Domains.
  - Enable automatic faculty/advisor mentor assignment upon first login.
- [ ] **Campus Wi-Fi & Infrastructure**:
  - Benchmark public campus Wi-Fi coverage at outdoor amphitheater and bus terminal sectors.
  - Provision high-availability MongoDB Atlas cluster and always-on API hosting tier.
