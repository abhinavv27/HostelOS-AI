# HostelOS AI — Technical Requirements Document (TRD)

**Version:** 1.0
**Companion to:** PRD.md
**Build approach:** Backend-first, commit-wise, designed for Claude Code with gstack (planning/QA) + Superpowers (TDD/build/commit discipline)

---

## 1. Architecture Overview

```
User
 |
 v
Next.js Frontend (App Router, TS, Tailwind, shadcn/ui)
 |
 | Clerk Auth
 v
Next.js API Routes / Server Actions
 |
 | Prisma ORM
 v
Neon PostgreSQL
 |
 | structured payloads
 v
FastAPI AI Service
 |
 | LangGraph workflows
 v
Gemini API
 |
 | insights / reports / decisions
 v
Next.js Dashboard (AI Insights, Reasoning Trace UI)
```

Two deployable units:
1. **`web/`** — Next.js app (frontend + API routes + Prisma)
2. **`ai-service/`** — FastAPI + LangGraph service (separate repo folder, separate deploy target)

---

## 2. Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Frontend | Next.js 14 (App Router) + TypeScript | |
| Styling | Tailwind CSS + shadcn/ui | Customized theme (see Design System) |
| Charts | Recharts | Occupancy, complaints, leave/visitor trends |
| Auth | Clerk | Role stored in `publicMetadata.role`, synced to DB `User.role` |
| ORM | Prisma | Schema in `web/prisma/schema.prisma` |
| DB | Neon PostgreSQL | Single DB shared by web + AI service |
| AI Backend | FastAPI (Python) | `/ai-service` |
| AI Orchestration | LangGraph | One graph per workflow |
| LLM | Gemini API (`google-generativeai`) | |
| QR | `qrcode` (generation), `html5-qrcode` (scanning) | |
| File uploads | UploadThing | Complaint images, profile photos |
| Hosting | Vercel (web), Render/Railway (ai-service), Neon (db) | |

---

## 3. Design System (Dark, Cinematic — Hackathon Differentiator)

This is the core visual direction. Avoid default shadcn light theme and generic purple-blue AI gradients.

**Palette**
- Background: near-black charcoal (`#0A0B0D` / `#0F1115`), layered surfaces at `#15171C`, `#1C1F26`
- Accent (primary): deep amber/gold (`#E8B84B`) for CTAs and active states — evokes "command center" warmth against dark UI
- Status colors: Critical = `#FF4D4F`, High = `#FF9F43`, Medium = `#4DA3FF`, Low = `#7FE0A8` — used consistently across complaint priority badges, alerts, and charts
- Text: off-white `#EDEDEF` primary, `#9A9DA6` secondary

**Typography**
- Headings: a condensed, slightly technical sans (e.g. "Space Grotesk" or "Sora") for a command-center feel
- Body: "Inter" for readability
- Monospace accents (e.g. "JetBrains Mono") for QR tokens, IDs, gate logs — reinforces "operations system" feel

**Layout & Motion**
- Persistent left sidebar per role (icons + labels), dark, with active-route accent glow
- Cards use subtle 1px borders (`#2A2D35`) rather than heavy shadows — flat dark elevation
- Numbers/stats animate on load (count-up) for dashboard cards
- AI Insight cards have a distinct treatment: thin amber left border + "AI" badge + collapsible "Show reasoning" section listing each LangGraph node's output as a small timeline

**Key custom components (beyond shadcn defaults)**
- `AIInsightCard` — insight + severity + expandable reasoning trace
- `ReasoningTimeline` — vertical step list (node name → output snippet)
- `OccupancyHeatmap` — block/floor grid colored by occupancy %
- `GatePassQR` — QR with status ring (active/used/expired color-coded)
- `RoleSidebar` — shared shell, role-aware nav items

Use the `frontend-design` skill conventions for spacing/tokens when implementing components in Claude Code.

---

## 4. Data Model

Use the Prisma schema from the original spec as the baseline (User, Student, Hostel, Room, Complaint, LeaveRequest, GatePass, GateLog, Visitor, Bill, MessFeedback, AIInsight). Key additions for this build:

- `AIInsight.sourceTrace: Json` — stores the LangGraph node-by-node output for the reasoning trace UI.
- `Complaint.aiStatus: enum (PENDING, COMPLETE, FAILED)` — for graceful AI-failure handling.
- `GateLog.reasoning: Json` — stores the gate verification graph's step outputs for the security UI.

---

## 5. AI Service (LangGraph) — Endpoint Contracts

```
POST /ai/complaint-intelligence   -> ComplaintInsight + reasoningTrace[]
POST /ai/generate-monthly-report  -> Report sections + reasoningTrace[]
POST /ai/crowd-alert              -> Alert + reasoningTrace[]
POST /ai/gate-verification        -> Decision + reasoningTrace[]
```

Every response includes a `reasoningTrace: { node: string, output: any }[]` array — each LangGraph node appends its output to this list before passing state forward. This is what powers the UI differentiator from PRD Section 5.

Workflows (graphs/nodes) follow the structure already defined in the original spec — `complaint_graph.py`, `report_graph.py`, `crowd_graph.py`, `gate_graph.py` — each node updates `TypedDict` state and appends to `reasoning_trace`.

---

## 6. Folder Structure

```
hostelos-ai/
├── web/                      # Next.js app
│   ├── app/
│   │   ├── (auth)/
│   │   ├── student/ ... warden/ ... admin/ ... security/ ... guest/
│   │   └── api/
│   ├── components/
│   ├── lib/
│   ├── prisma/
│   └── ...
├── ai-service/                # FastAPI + LangGraph
│   ├── main.py
│   ├── graphs/
│   ├── nodes/
│   ├── services/
│   └── schemas/
├── docs/
│   ├── PRD.md
│   ├── TRD.md
│   └── architecture-diagram.png
└── README.md
```

---

## 7. Commit-Wise Build Roadmap (Backend-First)

Designed so each commit is a clean, reviewable unit with a clear message — good for GitHub history and for using Superpowers' TDD-per-task loop. Each "commit group" below = one or more atomic commits.

### Phase 0 — Repo & Tooling Setup
- `chore: init monorepo structure (web/, ai-service/, docs/)`
- `chore: scaffold Next.js app with TS + Tailwind + shadcn/ui`
- `chore: scaffold FastAPI ai-service with base requirements.txt`
- `docs: add PRD and TRD to docs/`
- `chore: add .env.example for web and ai-service`

> **gstack step here:** run `/office-hours` and `/plan-ceo-review` against PRD.md before writing code, to sanity-check MVP scope and demo flow.

### Phase 1 — Database & Schema (Backend Core #1)
- `feat(db): add Prisma schema for User, Student, Hostel, Room`
- `feat(db): add Prisma schema for Complaint, LeaveRequest, GatePass, GateLog`
- `feat(db): add Prisma schema for Visitor, Bill, MessFeedback, AIInsight`
- `feat(db): add seed script with demo hostels, rooms, students, sample complaints`
- `chore(db): run prisma generate + db push, verify against Neon`

### Phase 2 — Auth & Role Routing (Backend Core #2)
- `feat(auth): integrate Clerk, configure sign-in/sign-up pages`
- `feat(auth): sync Clerk user → Prisma User on first login (webhook or callback)`
- `feat(auth): role-based middleware + redirect map (student/warden/admin/security/guest)`
- `test(auth): verify each role can only reach its own route tree`

### Phase 3 — Core CRUD APIs (Backend Core #3)
- `feat(api): students CRUD + registration endpoint`
- `feat(api): rooms CRUD + /api/rooms/available`
- `feat(api): room allocation endpoint with smart suggestion logic`
- `feat(api): complaints CRUD (create, list, status update, assign)`
- `feat(api): leave requests CRUD + approve/reject endpoints`
- `feat(api): gate pass generate + verify endpoints (DB logic only, no AI yet)`
- `feat(api): visitors CRUD + visitor verify endpoint`
- `feat(api): billing CRUD + status update`
- `feat(api): mess feedback CRUD`
- `feat(api): analytics aggregation endpoints (occupancy, complaints, visitors)`
- `test(api): role-based access tests for each endpoint group`

> Each bullet above = one commit. Use Superpowers' TDD loop per endpoint: write a request test first, then implement.

### Phase 4 — AI Service: Complaint Intelligence (Backend Core #4)
- `feat(ai): FastAPI app skeleton + health check`
- `feat(ai): ComplaintState schema + complaint_graph nodes (clean → classify → priority)`
- `feat(ai): add similar-complaint search + pattern detection nodes`
- `feat(ai): add department suggestion + admin insight generation nodes, wire graph with reasoning_trace`
- `feat(ai): expose POST /ai/complaint-intelligence endpoint`
- `feat(api): /api/ai-proxy/complaint-intelligence route, persist AIInsight + Complaint.aiStatus`
- `test(ai): graph unit test with sample complaint payload`

### Phase 5 — AI Service: Gate Verification
- `feat(ai): GateState schema + gate_graph nodes (decode QR → check pass → check leave → check expiry → decision)`
- `feat(ai): expose POST /ai/gate-verification, return decision + reasoning_trace`
- `feat(api): /api/ai-proxy/gate-verification route + GateLog creation with reasoning`

### Phase 6 — AI Service: Monthly Report + Crowd Alert
- `feat(ai): report_graph nodes (occupancy → complaints → leave → visitors → billing → mess → recommendations → final report)`
- `feat(ai): expose POST /ai/generate-monthly-report`
- `feat(ai): crowd_graph nodes (occupancy + gate logs + visitors → threshold compare → alert)`
- `feat(ai): expose POST /ai/crowd-alert`
- `feat(api): ai-proxy routes for report + crowd-alert, persist AIInsight rows`

### Phase 7 — Frontend Design System
- `feat(ui): dark theme tokens, fonts, color/status palette (Tailwind config)`
- `feat(ui): RoleSidebar shell + role-aware navigation`
- `feat(ui): AIInsightCard + ReasoningTimeline components`
- `feat(ui): OccupancyHeatmap + GatePassQR components`
- `feat(ui): landing page with project pitch + role login entry points`

> **gstack step here:** `/plan-design-review` (or equivalent) on the design system before building all role pages, to lock the visual language early.

### Phase 8 — Role Portals
- `feat(student): dashboard, profile, room details`
- `feat(student): complaint form + complaint list with AI status/priority`
- `feat(student): leave request form + status, gate pass view with QR`
- `feat(student): billing status + mess feedback form`
- `feat(warden): dashboard, leave approvals, complaint management for block`
- `feat(warden): visitor requests view`
- `feat(admin): dashboard with KPI cards + AI Insights feed`
- `feat(admin): student management, room management, room allocation UI`
- `feat(admin): complaints overview, billing overview`
- `feat(admin): analytics page with Recharts (occupancy, complaints, leave, visitors)`
- `feat(admin): reports page — trigger + render monthly report with reasoning trace`
- `feat(security): dashboard, QR scanner (html5-qrcode), verification result UI`
- `feat(security): gate logs list with reasoning trace per entry`
- `feat(guest): visitor request form + pass status + QR view`

### Phase 9 — QR Gate Pass End-to-End Wiring
- `feat(gatepass): generate QR token on leave approval, store in DB`
- `feat(gatepass): connect security scan → /api/ai-proxy/gate-verification → ALLOW/DENY UI`
- `feat(gatepass): mark pass used, prevent re-use, expiry handling`

### Phase 10 — Polish & Demo Prep
- `feat(ui): loading/empty/error states across all role pages`
- `feat(ui): toast notifications, responsive pass for student-facing pages`
- `chore: expand seed data for a compelling demo narrative (Block B Floor 2 pattern, etc.)`
- `docs: finalize README with architecture diagram + setup steps`
- `chore: record demo walkthrough script aligned with PRD Section 9`

> **gstack step here:** `/qa` for a browser-based pass over the full demo flow, then `/review` and `/ship`.

---

## 8. Using gstack + Superpowers Together (Practical Flow)

1. **Plan (gstack):** `/office-hours` on PRD.md → `/plan-ceo-review` → lock MVP scope per Section 6.1.
2. **Build (Superpowers, per commit group above):** for each bullet, Superpowers' loop is: write failing test → implement → pass test → two-stage review → commit with the message shown above.
3. **AI workflow commits specifically:** write a small fixture payload (e.g. the burning-smell complaint example) and assert on `reasoningTrace` structure, not just final output — this both tests correctness and guarantees the UI has data to render.
4. **Design checkpoint (gstack):** after Phase 7, run a design review pass before building all five portals on top of it — prevents rework.
5. **Ship (gstack):** `/qa` → `/review` → `/ship` at the end of Phase 10.

---

## 9. Environment Variables

```env
# web/.env
DATABASE_URL=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
AI_SERVICE_URL=http://localhost:8000
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=

# ai-service/.env
GEMINI_API_KEY=
DATABASE_URL=
```

---

## 10. Demo Flow (Reference)

1. Student submits "burning smell" complaint → LangGraph classifies Critical/Electrical, detects Block B Floor 2 pattern.
2. Admin dashboard shows the AI Insight card with expandable reasoning trace.
3. Student applies for leave → Warden approves → QR gate pass generated.
4. Security scans QR → Gate Verification graph runs → ALLOW_EXIT with reason shown step-by-step.
5. Admin clicks "Generate Monthly Report" → Report graph runs across all data sources → rendered report with recommendations and reasoning trace.