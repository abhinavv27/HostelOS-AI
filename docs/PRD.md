# HostelOS AI — Product Requirements Document (PRD)

**Version:** 1.0
**Author:** Abhinav Chauhan
**Status:** Draft for hackathon build

---

## 1. One-Line Pitch

HostelOS AI is an AI-powered, role-based hostel operations command center — combining live occupancy, complaint intelligence, QR gate passes, visitor management, and LangGraph-generated reports into one platform that replaces WhatsApp groups, paper registers, and spreadsheets.

---

## 2. Problem Statement

College hostels run on fragmented, manual coordination:

- Room allocation is done by hand with no live occupancy view.
- Complaints are logged informally and never analyzed for patterns (e.g. recurring electrical faults on one floor).
- Leave requests and gate passes are paper-based, easy to forge, and slow to verify.
- Visitor entry is untracked, creating security gaps.
- Admins have no single dashboard and write monthly reports manually from scattered data.

The result: slow complaint resolution, security blind spots, poor visibility for wardens/admins, and zero data-driven decision-making.

---

## 3. Goals

### Product Goals
- Give every role (Student, Warden, Admin, Security, Guest) a focused dashboard with exactly the data and actions they need.
- Replace manual gate passes with QR-based, AI-verified entry/exit.
- Turn raw complaint text into structured, prioritized, pattern-aware admin insights automatically.
- Generate a presentable, data-backed monthly hostel report with one click.

### Hackathon Goals
- Demonstrate a working end-to-end flow (complaint → AI insight → leave → gate pass → security scan → monthly report) within a 2-3 minute demo.
- Show a visually distinctive, dark/cinematic UI that doesn't look like a generic admin template.
- Showcase LangGraph as a genuine multi-step reasoning pipeline, not a single LLM call — visible via an "AI reasoning trace" in the UI.
- Be fully functional with seeded demo data so judges can interact live.

---

## 4. Target Users / Personas

| Role | Who | Primary Need |
|---|---|---|
| **Student** | Hostel resident | See room/bill/leave status, raise complaints, get gate pass |
| **Warden** | Block in-charge staff | Approve leave, manage complaints for their block |
| **Admin** | Hostel/college administration | Full visibility, room allocation, AI insights, reports |
| **Security** | Gate staff | Scan & verify QR passes, log entries/exits |
| **Guest/Parent** | Visitors | Request visit, get visitor QR pass |

---

## 5. The AI Differentiator

Most student hostel projects are CRUD dashboards. HostelOS AI's differentiator is a **LangGraph reasoning layer** that is visible to the user, not hidden:

1. **Complaint Intelligence Agent** — classifies category/priority, detects repeat-issue patterns by block/floor, recommends department + action.
2. **Monthly Report Agent** — synthesizes occupancy, complaints, leave, visitors, billing, and mess feedback into a written report with recommendations.
3. **Crowd Alert Agent** — flags abnormal visitor/occupancy spikes against historical baselines.
4. **Gate Verification Agent** — multi-step check (QR validity → leave approval → expiry → decision) shown step-by-step to security staff.

For the demo, each AI output should be paired with a small "Show AI reasoning" expandable trace showing each LangGraph node's output — this is what makes judges remember the project.

---

## 6. Scope

### 6.1 MVP (Must Build — judged core)
- Clerk auth with 5 roles + role-based redirect/middleware
- Student registration & profile
- Hostel/Room CRUD + room allocation (with smart suggestion logic)
- Complaint submission + **Complaint Intelligence LangGraph workflow**
- Leave request + Warden approval/rejection
- QR gate pass generation + **Gate Verification LangGraph workflow** + Security scanner UI
- Admin analytics dashboard (occupancy, complaints, leave at a glance)
- **Monthly Report LangGraph workflow** with rendered report view

### 6.2 Should Build (adds polish/depth)
- Visitor management + visitor QR
- Billing overview (mocked payment status)
- Mess feedback + rating trends
- **Crowd Alert LangGraph workflow**
- Centralized "AI Insights" feed for admin
- Charts: complaints by category/priority, occupancy by hostel, leave/visitor trends

### 6.3 Could / Mock (do not build for real)
- Face recognition (UI placeholder + "consent-based, optional" note only)
- Real payment gateway (status toggle only)
- Electricity meter integration
- WhatsApp/SMS notifications (in-app notification bell instead)
- Real-time camera crowd detection

### 6.4 Out of Scope
- Native mobile apps
- Multi-college / multi-tenant support
- Production-grade load testing

---

## 7. Key User Stories (per role)

**Student**
- As a student, I register once and see my assigned room, bill status, and complaint history on one dashboard.
- As a student, I submit a complaint with a photo and immediately see its AI-assigned category and priority.
- As a student, I apply for leave and receive a QR gate pass the moment my warden approves it.

**Warden**
- As a warden, I see only my block's students, complaints, and pending leave requests.
- As a warden, I approve/reject leave with one click, which auto-generates the gate pass on approval.

**Admin**
- As an admin, I see live occupancy across all hostels and can allocate rooms with a system-suggested best match.
- As an admin, I see a feed of AI-generated alerts (e.g. "5 electrical complaints on Block B Floor 2 in 10 days").
- As an admin, I click "Generate Monthly Report" and get a structured, written report in under a minute.

**Security**
- As security, I scan a student's QR and instantly see ALLOW/DENY with a reason, not just raw data.
- As security, every scan is logged automatically for audit.

**Guest/Parent**
- As a guest, I submit a visit request and, once approved, receive a QR pass valid for a specific time window.

---

## 8. Non-Functional Requirements

- **Security & Privacy:** Role-based access strictly enforced at the API layer (not just UI). QR tokens are unique, signed/hashed, single-use. No sensitive student data exposed to guest role.
- **Performance:** AI workflow responses should return in <5s for complaint intelligence and gate verification (acceptable for live demo); report generation can take longer (10-20s) with a loading state.
- **Reliability:** AI service failure must degrade gracefully — complaint still saves even if AI classification fails (status: "AI analysis pending").
- **Design:** Dark, cinematic visual identity (not default shadcn light theme); consistent typography and motion; mobile-responsive for student-facing pages at minimum.
- **Explainability:** Every AI-generated field (priority, pattern, recommendation) must be traceable to a LangGraph node output for the "reasoning trace" UI.

---

## 9. Success Criteria (Demo Day)

1. Live walkthrough of the full demo flow (Section "Final Demo Summary" in the TRD) without manual DB edits.
2. At least one "wow" AI moment: the complaint → pattern detection → admin alert sequence, shown with reasoning trace.
3. Visually cohesive, distinctive UI across all 5 portals.
4. Clean GitHub history showing incremental, logical commits (backend-first) — demonstrates real engineering process to judges/recruiters.
5. README with architecture diagram, setup instructions, and a 60-90 second demo video/GIF.

---

## 10. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| LangGraph + Gemini latency/availability during demo | Cache/seed sample AI outputs as fallback; show "reasoning trace" from cached run if live call fails |
| Scope too large for hackathon timeline | Strict MVP-first order (see TRD commit roadmap); "Should Build" items are cut first if time runs short |
| Generic-looking AI dashboard | Dedicated design pass (dark/cinematic theme, custom charts, motion) — see TRD design system |
| Role-based access bugs leaking data | Centralize auth checks in middleware + server-side guards, write tests for each role boundary |