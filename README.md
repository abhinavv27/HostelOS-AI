# HostelOS AI

AI-powered, role-based hostel operations command center with QR gate pass, complaint intelligence, and real-time analytics.

---

## How to Run

You need **two servers** running simultaneously: the **Web backend** (Next.js) and the **AI service** (FastAPI).

### 1. Prerequisites

- Node.js 20+
- Python 3.11+
- A PostgreSQL database (Neon, Supabase, Railway, or local)
- A Clerk account at https://app.clerk.com
- A Gemini API key at https://aistudio.google.com

### 2. Environment Variables

#### Web Backend (`web/.env`)

```env
# Database
DATABASE_URL="postgresql://user:password@host:port/dbname?sslmode=require"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_live_..."
CLERK_SECRET_KEY="sk_live_..."
CLERK_WEBHOOK_SECRET="whsec_..."

# AI Service URL (the FastAPI server)
AI_SERVICE_URL="http://localhost:8000"
```

#### AI Service (`ai-service/.env`)

```env
GEMINI_API_KEY="AIza..."
DATABASE_URL="postgresql://user:password@host:port/dbname?sslmode=require"
```

### 3. Start the Web Backend

```bash
cd web
npm install

# Generate Prisma client and sync schema
npx prisma generate
npx prisma db push

# (Optional) Seed demo data
npx tsx prisma/seed.ts

# Start dev server
npm run dev
```

The web app runs at **http://localhost:3000**.

### 4. Start the AI Service

```bash
cd ai-service
py -m venv .venv
.venv\Scripts\activate      # Windows
# source .venv/bin/activate  # macOS/Linux

pip install -r requirements.txt
uvicorn main:app --reload
```

The AI service runs at **http://localhost:8000**.

### 5. Set Up Clerk Users

1. Go to your Clerk dashboard → **Users** → **Add User**
2. Create users matching the seed data (or create new ones)
3. In each user's **Public metadata**, set:
   ```json
   { "role": "STUDENT" }
   ```
   Replace `STUDENT` with `WARDEN`, `ADMIN`, `SECURITY`, or `GUEST` as needed.
4. Sign in at `http://localhost:3000` — the middleware routes you to the correct dashboard based on your role.

---

## Demo Flow (5 minutes)

| Step | Action | URL |
|------|--------|-----|
| 1 | Student submits a complaint | `/student/complaints/new` |
| 2 | Warden reviews AI-prioritized complaints | `/warden/complaints` |
| 3 | Student applies for leave | `/student/leave/new` |
| 4 | Warden approves leave → QR pass auto-generated | `/warden/leaves` |
| 5 | Student views QR pass | `/student/gate-passes` |
| 6 | Security scans QR token → ALLOW/DENY | `/security` |
| 7 | Admin monitors analytics + AI insights | `/admin` |

---

## Architecture

```
┌─ Guest ──┐  ┌─ Student ─┐  ┌─ Warden ─┐  ┌─ Admin ──┐  ┌─ Security ─┐
└────┬──────┘  └─────┬─────┘  └────┬─────┘  └────┬─────┘  └─────┬──────┘
     │               │              │             │               │
     └───────────────┼──────────────┼─────────────┼───────────────┘
                     │              │             │
              ┌──────▼──────────────▼─────────────▼──────┐
              │          Next.js 16 App Router           │
              │          (Clerk Auth + Role Guard)        │
              └──────────────────┬────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                         │
            ┌───────▼───────┐       ┌─────────▼────────┐
            │    Prisma      │       │  AI Service       │
            │  (PostgreSQL)  │       │  FastAPI + Gemini │
            └────────────────┘       └───────────────────┘
```

## Tech Stack

| Layer     | Technology                                                   |
|-----------|--------------------------------------------------------------|
| **Web**   | Next.js 16, TypeScript, Tailwind CSS 4, shadcn/ui, Clerk    |
| **DB**    | PostgreSQL, Prisma ORM                                       |
| **AI**    | FastAPI, LangGraph, Gemini API                               |
| **Auth**  | Clerk (5 roles: Student, Warden, Admin, Security, Guest)     |

## Links

- [PRD](docs/PRD.md)
- [TRD](docs/TRD.md)
