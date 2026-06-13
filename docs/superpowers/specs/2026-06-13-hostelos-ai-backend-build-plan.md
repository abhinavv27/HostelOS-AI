# HostelOS AI — Backend Build Plan (Phases 0-5)

**Date:** 2026-06-13
**Source:** TRD.md, PRD.md
**Approach:** 2-Track Parallel Agent Execution

## Scope

Build Phases 0-5 per TRD commit roadmap:
- Phase 0: Repo & Tooling Setup
- Phase 1: Database & Schema (Prisma)
- Phase 2: Auth & Role Routing (Clerk)
- Phase 3: Core CRUD APIs
- Phase 4: AI Service — Complaint Intelligence
- Phase 5: AI Service — Gate Verification

## Architecture

```
web/ (Next.js App Router + Prisma + Clerk)
  └── app/api/        → CRUD endpoints + AI proxy routes
  └── prisma/         → Schema + seed
  └── middleware.ts    → Clerk auth + role guard
ai-service/ (FastAPI + LangGraph + Gemini)
  └── graphs/         → complaint_graph.py, gate_graph.py
  └── nodes/          → Individual LangGraph node functions
  └── services/       → DB helpers, Gemini client
  └── main.py         → FastAPI entry + route handlers
```

## Agent Split

### Track 1: Web Backend Agent
- Phase 0 → 1 → 2 → 3 → 4 (AI proxy routes)

### Track 2: AI Service Agent (starts after Phase 1)
- Phase 4 (complaint intelligence) → Phase 5 (gate verification)

## Commit Structure

Each TRD bullet = one atomic commit to `main`:
- `chore: init monorepo structure (web/, ai-service/, docs/)`
- `feat(db): add Prisma schema for User, Student, Hostel, Room`
- `feat(db): add Prisma schema for Complaint, LeaveRequest, GatePass, GateLog`
- ... etc per TRD Section 7

## gstack Checkpoints
- After Phase 1: Prisma schema verification
- After Phase 3: API endpoint smoke tests
- After Phase 5: End-to-end complaint → AI classify → gate pass → verify
