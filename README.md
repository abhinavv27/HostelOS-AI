# HostelOS AI

AI-powered, role-based hostel operations command center.

## Architecture

```
web/              — Next.js 16 App Router (Prisma + Clerk)
ai-service/       — FastAPI + LangGraph + Gemini
docs/             — PRD, TRD, design specs
```

## Phases (Backend-First Build)

| Phase | Status | Description |
|-------|--------|-------------|
| Phase 0 | Done | Monorepo scaffold |
| Phase 1 | Done | Prisma schema + seed |
| Phase 2 | Pending | Clerk auth + role routing |
| Phase 3 | Pending | Core CRUD APIs |
| Phase 4 | Pending | AI: Complaint Intelligence |
| Phase 5 | Pending | AI: Gate Verification |
| Phase 6 | TBD | AI: Monthly Report + Crowd Alert |
| Phase 7 | TBD | Frontend Design System |
| Phase 8 | TBD | Role Portals |
| Phase 9 | TBD | QR Gate Pass E2E |
| Phase 10 | TBD | Polish & Demo |

## Tech Stack

- **Web:** Next.js 16, TypeScript, Tailwind CSS, shadcn/ui, Prisma, Clerk
- **AI:** FastAPI, LangGraph, Gemini API
- **DB:** Neon PostgreSQL
- **Auth:** Clerk (5 roles: Student, Warden, Admin, Security, Guest)

## Getting Started

### Web Backend

```bash
cd web
cp .env.example .env  # fill in DATABASE_URL, Clerk keys
npm run dev
```

### AI Service

```bash
cd ai-service
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env  # fill in GEMINI_API_KEY
uvicorn main:app --reload
```

## Demo Flow

1. Student submits complaint → LangGraph classifies it
2. Admin sees AI Insight card with reasoning trace
3. Student applies for leave → Warden approves → QR pass generated
4. Security scans QR → Gate Verification graph → ALLOW/DENY
5. Admin generates monthly report with one click

## Links

- [PRD](docs/PRD.md)
- [TRD](docs/TRD.md)
