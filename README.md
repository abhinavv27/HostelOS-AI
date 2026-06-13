# HostelOS AI

AI-powered, role-based hostel operations command center with QR gate pass, complaint intelligence, and real-time analytics.

## Architecture

```
┌─ Guest ──┐  ┌─ Student ─┐  ┌─ Warden ─┐  ┌─ Admin ──┐  ┌─ Security ─┐
└────┬──────┘  └─────┬─────┘  └────┬─────┘  └────┬─────┘  └─────┬──────┘
     │               │              │             │               │
     └───────────────┼──────────────┼─────────────┼───────────────┘
                     │              │             │
              ┌──────▼──────────────▼─────────────▼──────┐
              │          Next.js 16 App Router           │
              │   (Clerk Auth / Middleware / Role Guard)  │
              │                                           │
              │  Server Components     Client Components  │
              │  Server Actions        useQuery/fetch     │
              └──────────────────┬────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                         │
            ┌───────▼───────┐       ┌─────────▼────────┐
            │    Prisma      │       │  AI Service       │
            │  (PostgreSQL)  │       │  FastAPI + Gemini │
            │                │       │                   │
            │  Users/Rooms   │       │  Complaint Intel  │
            │  Complaints    │       │  Gate Verification│
            │  Leave/GatePass│       │  Monthly Report   │
            │  Bills/Visitors│       │  Crowd Alerts     │
            └────────────────┘       └───────────────────┘
```

## Tech Stack

| Layer     | Technology                                                          |
|-----------|---------------------------------------------------------------------|
| **Web**   | Next.js 16, TypeScript, Tailwind CSS 4, shadcn/ui, Clerk           |
| **DB**    | Neon PostgreSQL, Prisma ORM (with @prisma/adapter-pg)               |
| **AI**    | FastAPI, LangGraph, Gemini API (Google AI)                          |
| **Auth**  | Clerk (5 roles: Student, Warden, Admin, Security, Guest)            |

## Build Phases

| Phase | Status | Description |
|-------|--------|-------------|
| 0     | Done | Monorepo scaffold (Next.js + FastAPI) |
| 1     | Done | Prisma schema with all models |
| 2     | Done | Clerk auth + role-based middleware |
| 3     | Done | Core CRUD APIs for all entities |
| 4     | Done | AI: Complaint Intelligence (LangGraph) |
| 5     | Done | AI: Gate Verification service |
| 6     | Done | AI: Monthly Report + Crowd Alerts |
| 7     | Done | Frontend design system (dark theme) |
| 8     | Done | Role portals (5 roles full pages) |
| 9     | Done | QR Gate Pass end-to-end wiring |
| 10    | Done | Polish: live data, loading states, seed, README |

## Getting Started

### Prerequisites

- Node.js 20+
- Python 3.11+
- PostgreSQL database (Neon, Supabase, or local)
- Clerk account (app.clerk.com)
- Gemini API key (aistudio.google.com)

### Web Backend

```bash
cd web
cp .env.example .env
```

Fill in `.env`:
```env
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_live_..."
CLERK_SECRET_KEY="sk_live_..."
CLERK_WEBHOOK_SECRET="whsec_..."
AI_SERVICE_URL="http://localhost:8000"
```

Then:
```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

To seed demo data:
```bash
npx tsx prisma/seed.ts
```

### AI Service

```bash
cd ai-service
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
```

Fill in `.env`:
```env
GEMINI_API_KEY="AIza..."
DATABASE_URL="postgresql://..."
```

Then:
```bash
uvicorn main:app --reload
```

## Demo Walkthrough

### 1. Student submits a complaint
- Navigate to `/student/complaints/new`
- Fill in title, category, description → submit
- AI service classifies priority and generates insight
- View AI-enhanced complaint at `/student/complaints`

### 2. Warden reviews complaints
- Navigate to `/warden/complaints`
- See AI-prioritized list with severity badges
- Update status (In Progress, Resolved)

### 3. Student applies for leave
- Navigate to `/student/leave/new`
- Select dates, enter reason → submit

### 4. Warden approves leave → QR gate pass generated
- Navigate to `/warden/leaves`
- Click "Approve" on pending leave
- GatePass is auto-created with UUID QR token

### 5. Student views QR pass
- Navigate to `/student/gate-passes`
- Active passes show real QR codes via qrcode.react

### 6. Security scans QR at gate
- Navigate to `/security` (Scanner page)
- Enter the QR token manually (camera scanner coming)
- System validates: checks status, expiry, calls AI verification
- Shows ALLOW/DENY with student name and expiry info
- Pass is marked USED — cannot be re-used

### 7. Admin monitors everything
- Dashboard with live KPIs at `/admin`
- Analytics with occupancy/complaints/visitors charts at `/admin/analytics`
- AI insights feed with trending patterns

## Project Structure

```
HostelOS AI/
├── web/                          # Next.js application
│   ├── app/
│   │   ├── api/                  # Route handlers (all entities)
│   │   ├── (auth)/               # Sign-in/sign-up pages
│   │   ├── student/              # Student portal
│   │   ├── warden/               # Warden portal
│   │   ├── admin/                # Admin portal
│   │   ├── security/             # Security gate portal
│   │   └── guest/                # Guest visit portal
│   ├── components/
│   │   ├── layout/               # DashboardShell, Sidebar, Header
│   │   ├── ui/                   # shadcn/ui components
│   │   └── ai/                   # AI insight cards, verification result
│   ├── lib/                      # Auth, DB, helpers, constants
│   ├── prisma/                   # Schema + seed
│   └── proxy.ts                  # Clerk middleware + role guard
│
├── ai-service/                   # FastAPI AI service
│   ├── app/
│   │   ├── agents/               # LangGraph agent definitions
│   │   │   ├── complaint_graph.py
│   │   │   ├── gate_verification_graph.py
│   │   │   ├── monthly_report_graph.py
│   │   │   └── crowd_alert_graph.py
│   │   ├── api/                  # FastAPI route handlers
│   │   ├── models/               # Pydantic models
│   │   └── utils/                # Gemini client, helpers
│   └── main.py
│
├── docs/                         # PRD & TRD
│   ├── PRD.md
│   └── TRD.md
└── DESIGN.md                     # UI design system
```

## API Overview

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/complaints` | GET/POST | Any | List/create complaints |
| `/api/leave-requests` | GET/POST | Any | List/create leave requests |
| `/api/leave-requests/[id]/approve` | POST | Warden/Admin | Approve leave → generates GatePass |
| `/api/leave-requests/[id]/reject` | POST | Warden/Admin | Reject leave |
| `/api/gate-passes` | GET/POST | Any | List/create gate passes |
| `/api/gate-passes/verify-by-token` | POST | Security | Validate QR token (read-only) |
| `/api/gate-passes/verify-and-use` | POST | Security | Verify + mark used + log |
| `/api/gate-logs` | GET | Security/Admin | Gate verification logs |
| `/api/visitors` | GET/POST | Any | List/create visitor requests |
| `/api/bills` | GET | Any | List bills |
| `/api/mess-feedback` | GET/POST | Any | List/submit mess feedback |
| `/api/students` | GET | Admin | List all students |
| `/api/students/me` | GET | Student | Current student profile |
| `/api/rooms` | GET | Any | List rooms |
| `/api/analytics/complaints` | GET | Any | Complaint analytics |
| `/api/analytics/leaves` | GET | Any | Leave analytics |
| `/api/analytics/occupancy` | GET | Any | Occupancy analytics |
| `/api/analytics/visitors` | GET | Any | Visitor analytics |
| `/api/ai-proxy/gate-verification` | POST | Security | AI gate verification |
| `/api/ai-proxy/complaint-intelligence` | POST | Any | AI complaint insight |

## Links

- [PRD](docs/PRD.md) — Product Requirements Document
- [TRD](docs/TRD.md) — Technical Requirements Document
- [DESIGN](DESIGN.md) — UI Design System
