HostelOS AI — Design PRD
Version: 1.0Status: ActiveLast Updated: 2026-06-13

Design Philosophy
One sentence: HostelOS AI should look like a well-funded startup's internal operations tool — clean, functional, and confident without being flashy.
Core principles:

Restraint over decoration — Every visual element must earn its place
Clarity over cleverness — Users should never wonder "what does this do?"
Consistency over novelty — Same patterns everywhere, no surprises
Performance over polish — Fast beats pretty every time


1. Color System
1.1 Base Palette
We use a warm zinc scale for backgrounds (not pure blacks) and a single accent color for actions.

Copy to clipboard
Insert at cursor
Backgrounds (warm blacks)
├── base:      #09090b   → Page background
├── surface:   #18181b   → Cards, panels
├── elevated:  #27272a   → Modals, dropdowns, popovers
└── muted:     #3f3f46   → Disabled states, skeleton loaders

Text (proper contrast)
├── primary:   #fafafa   → Headings, important content
├── secondary: #a1a1aa   → Body text, descriptions
└── tertiary:  #71717a   → Captions, timestamps, placeholders

Borders
├── default:   rgba(255, 255, 255, 0.06)   → Card borders
└── hover:     rgba(255, 255, 255, 0.10)   → Hover states

Accent (ONE color)
├── accent:    #3b82f6   → Primary actions, links, focus rings
└── accent-subtle: rgba(59, 130, 246, 0.10)   → Accent backgrounds

Semantic (muted, not neon)
├── success:   #22c55e   → Approved, complete, valid
├── warning:   #eab308   → Pending, attention needed
└── danger:    #dc2626   → Denied, error, destructive

1.2 Role-Based Accents
Each role gets a subtle accent variation in their sidebar/header only — not throughout the entire UI.



Role
Accent
Hex
Usage



Student
Blue
#3b82f6
Default


Warden
Violet
#8b5cf6
Sidebar highlight only


Admin
Amber
#f59e0b
Sidebar highlight only


Security
Emerald
#10b981
Sidebar highlight only


Guest
Cyan
#06b6d4
Sidebar highlight only


1.3 What NOT to Do

❌ Gradients on cards or buttons
❌ Glowing box-shadows (except focus states)
❌ Multiple accent colors on one page
❌ Neon/bright semantic colors
❌ Pure black (#000000) backgrounds


2. Typography
2.1 Font Stack

Copy to clipboard
Insert at cursor
/* Primary — system fonts for performance */
--font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

/* Alternative — Geist (if loading custom fonts) */
--font-sans: "Geist", sans-serif;

/* Monospace — for codes, IDs, AI traces */
--font-mono: "Geist Mono", "SF Mono", "Consolas", monospace;

2.2 Type Scale



Name
Size
Weight
Letter-spacing
Use case



display
2.25rem
600
-0.025em
Landing hero only


h1
1.875rem
600
-0.025em
Page titles


h2
1.5rem
600
-0.02em
Section headers


h3
1.125rem
500
-0.01em
Card titles


body
0.875rem
400
0
Default text


small
0.75rem
400
0.01em
Captions, timestamps


mono
0.75rem
400
0
Codes, IDs, traces


2.3 Typography Rules

Headings: Always use negative letter-spacing (tighter)
Body: Neutral letter-spacing, 1.5 line-height
Small text: Slightly positive letter-spacing for readability
Numbers: Use tabular figures in tables for alignment
Monospace: Only for data that needs to be copied (IDs, codes, QR data)


3. Spacing System
All spacing uses an 8px base grid.

Copy to clipboard
Insert at cursor
--space-0:  0
--space-1:  0.25rem   (4px)   → Tight gaps, icon padding
--space-2:  0.5rem    (8px)   → Default gap
--space-3:  0.75rem   (12px)  → Card padding (small)
--space-4:  1rem      (16px)  → Card padding (default)
--space-5:  1.5rem    (24px)  → Section gaps
--space-6:  2rem      (32px)  → Page section margins
--space-8:  3rem      (48px)  → Major section breaks
--space-10: 4rem      (64px)  → Page top/bottom padding

3.1 Spacing Rules

Card padding: space-4 (16px) or space-5 (24px)
Gap between cards: space-4 (16px)
Gap between sections: space-6 (32px)
Sidebar width: 240px (fixed)
Content max-width: 1200px (centered)


4. Component Specifications
4.1 Cards

Copy to clipboard
Insert at cursor
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1rem;  /* or 1.5rem for larger cards */
}

.card:hover {
  border-color: var(--border-hover);
  transform: translateY(-1px);
  transition: all 0.15s ease;
}

Card variants:



Variant
Background
Border
Use case



default
surface
border
Most cards


elevated
elevated
border
Modals, dropdowns


interactive
surface
border → hover
Clickable cards


ghost
transparent
none
Inline sections


4.2 Buttons

Copy to clipboard
Insert at cursor
/* Primary — accent background */
.btn-primary {
  background: var(--accent);
  color: white;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: opacity 0.15s;
}
.btn-primary:hover { opacity: 0.9; }

/* Secondary — subtle background */
.btn-secondary {
  background: var(--elevated);
  color: var(--text-primary);
  border: 1px solid var(--border);
}
.btn-secondary:hover { border-color: var(--border-hover); }

/* Ghost — text only */
.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
}
.btn-ghost:hover { color: var(--text-primary); }

/* Danger — for destructive actions */
.btn-danger {
  background: rgba(220, 38, 38, 0.1);
  color: var(--danger);
}

Button sizes:



Size
Padding
Font size
Use case



sm
0.375rem 0.75rem
0.75rem
Table actions


md
0.5rem 1rem
0.875rem
Default


lg
0.75rem 1.5rem
0.875rem
Primary CTAs


4.3 Status Badges
Always use muted backgrounds with matching text color.

Copy to clipboard
Insert at cursor
.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.125rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 6px;
}

.badge-success {
  background: rgba(34, 197, 94, 0.1);
  color: #4ade80;  /* Slightly lighter for contrast */
}

.badge-warning {
  background: rgba(234, 179, 8, 0.1);
  color: #facc15;
}

.badge-danger {
  background: rgba(220, 38, 38, 0.1);
  color: #f87171;
}

.badge-neutral {
  background: var(--muted);
  color: var(--text-secondary);
}

4.4 Form Inputs

Copy to clipboard
Insert at cursor
.input {
  background: var(--base);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: var(--text-primary);
  transition: border-color 0.15s, box-shadow 0.15s;
}

.input:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.input::placeholder {
  color: var(--text-tertiary);
}

.input:disabled {
  background: var(--muted);
  cursor: not-allowed;
}

4.5 Tables

Copy to clipboard
Insert at cursor
.table {
  width: 100%;
  border-collapse: collapse;
}

.table th {
  text-align: left;
  padding: 0.75rem 1rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid var(--border);
}

.table td {
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--border);
}

.table tr:hover td {
  background: var(--elevated);
}


5. Layout Templates
5.1 Dashboard Shell

Copy to clipboard
Insert at cursor
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  ┌──────────┐  ┌─────────────────────────────────────────────┐ │
│  │          │  │  Header                                     │ │
│  │  Sidebar │  │  - Breadcrumb (optional)                    │ │
│  │  240px   │  │  - Page title                               │ │
│  │  fixed   │  │  - Actions (right-aligned)                  │ │
│  │          │  └─────────────────────────────────────────────┘ │
│  │  ┌────┐  │                                                  │
│  │  │Logo│  │  ┌─────────────────────────────────────────────┐ │
│  │  └────┘  │  │                                             │ │
│  │          │  │  Content Area                               │ │
│  │  Nav     │  │  max-width: 1200px                          │ │
│  │  items   │  │  padding: 24px                              │ │
│  │          │  │                                             │ │
│  │          │  │                                             │ │
│  │  ──────  │  │                                             │ │
│  │          │  │                                             │ │
│  │  User    │  │                                             │ │
│  │  menu    │  └─────────────────────────────────────────────┘ │
│  └──────────┘                                                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

5.2 Page Header

Copy to clipboard
Insert at cursor
<header className="flex items-center justify-between mb-6">
  <div>
    <p className="text-sm text-tertiary">Dashboard / Complaints</p>
    <h1 className="text-2xl font-semibold tracking-tight text-primary mt-1">
      Complaints
    </h1>
  </div>
  <div className="flex items-center gap-3">
    <Button variant="secondary">Export</Button>
    <Button variant="primary">New Complaint</Button>
  </div>
</header>

5.3 Stat Cards Row

Copy to clipboard
Insert at cursor
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
  <StatCard label="Total Rooms" value="1,000" />
  <StatCard label="Occupied" value="847" change="+12" />
  <StatCard label="Pending Complaints" value="23" />
  <StatCard label="Leave Requests" value="8" />
</div>

5.4 Content Card with Table

Copy to clipboard
Insert at cursor
<div className="bg-surface border border-border rounded-xl">
  <div className="px-4 py-3 border-b border-border flex items-center justify-between">
    <h2 className="font-medium text-primary">Recent Complaints</h2>
    <Input placeholder="Search..." className="w-64" />
  </div>
  <Table data={complaints} columns={columns} />
  <div className="px-4 py-3 border-t border-border">
    <Pagination />
  </div>
</div>


6. AI Components
6.1 AI Reasoning Trace
This is the key differentiator. Style it like developer tools (Chrome DevTools, Vercel logs).

Copy to clipboard
Insert at cursor
<details className="border border-border rounded-lg overflow-hidden">
  <summary className="px-4 py-3 bg-elevated cursor-pointer flex items-center gap-2 text-sm text-secondary hover:text-primary">
    <ChevronRight className="w-4 h-4 transition-transform group-open:rotate-90" />
    <span className="font-medium">View AI reasoning</span>
    <span className="ml-auto text-xs text-tertiary font-mono">3 steps • 1.2s</span>
  </summary>
  
  <div className="p-4 font-mono text-xs space-y-2 bg-base">
    <div className="flex gap-3">
      <span className="text-tertiary select-none w-4">01</span>
      <span className="text-accent">classify_complaint</span>
      <span className="text-tertiary">→</span>
      <span className="text-primary">category: "electrical", priority: "high"</span>
    </div>
    <div className="flex gap-3">
      <span className="text-tertiary select-none w-4">02</span>
      <span className="text-accent">detect_patterns</span>
      <span className="text-tertiary">→</span>
      <span className="text-primary">found 4 similar in Block B Floor 2</span>
    </div>
    <div className="flex gap-3">
      <span className="text-tertiary select-none w-4">03</span>
      <span className="text-accent">recommend_action</span>
      <span className="text-tertiary">→</span>
      <span className="text-primary">"Schedule electrician inspection"</span>
    </div>
  </div>
</details>

6.2 AI Insight Card

Copy to clipboard
Insert at cursor
<div className="bg-surface border border-border rounded-xl p-4">
  <div className="flex items-start gap-3">
    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
      <Sparkles className="w-4 h-4 text-accent" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-primary">
        Pattern Detected: Electrical Issues
      </p>
      <p className="text-sm text-secondary mt-1">
        5 electrical complaints from Block B Floor 2 in the last 10 days. 
        Consider scheduling a maintenance inspection.
      </p>
      <div className="flex items-center gap-2 mt-3">
        <Button size="sm" variant="primary">Take Action</Button>
        <Button size="sm" variant="ghost">Dismiss</Button>
      </div>
    </div>
  </div>
</div>

6.3 Gate Verification Result

Copy to clipboard
Insert at cursor
{/* ALLOW state */}
<div className="text-center p-8">
  <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto">
    <Check className="w-10 h-10 text-success" />
  </div>
  <h2 className="text-2xl font-semibold text-primary mt-4">ALLOWED</h2>
  <p className="text-secondary mt-2">Valid leave pass for Rahul Sharma</p>
  <p className="text-xs text-tertiary mt-1">Expires: 15 Jun 2026, 6:00 PM</p>
</div>

{/* DENY state */}
<div className="text-center p-8">
  <div className="w-20 h-20 rounded-full bg-danger/10 flex items-center justify-center mx-auto">
    <X className="w-10 h-10 text-danger" />
  </div>
  <h2 className="text-2xl font-semibold text-primary mt-4">DENIED</h2>
  <p className="text-secondary mt-2">Leave request not approved</p>
  <p className="text-xs text-tertiary mt-1">Contact warden for assistance</p>
</div>


7. Page Specifications
7.1 Student Dashboard
Layout:

Welcome message with student name
3 stat cards: Room info, Pending complaints, Leave status
Quick actions: New complaint, Apply for leave
Recent activity list

Key elements:

Room card showing block, floor, room number
QR code preview (if active leave)
Complaint history with status badges

7.2 Warden Dashboard
Layout:

Block overview stats (occupancy, complaints, pending leaves)
Pending leave requests table (approve/reject actions)
Recent complaints for their block
Quick filters by floor

Key elements:

Approve/Reject buttons inline in table
Complaint priority badges
Student quick-view on hover/click

7.3 Admin Dashboard
Layout:

4 stat cards: Total occupancy, Active complaints, Pending leaves, Today's visitors
AI Insights feed (pattern alerts)
Charts: Complaints by category, Occupancy trend
Quick actions: Generate report, Allocate room

Key elements:

AI insight cards with actions
"Generate Monthly Report" prominent button
Hostel/block selector for filtering

7.4 Security Scanner
Layout:

Large QR scanner area (center)
Recent scans log (below or side)
Manual entry fallback

Key elements:

Full-screen scanner option
Large, clear ALLOW/DENY result
AI reasoning trace for verification steps
Auto-log every scan

7.5 Guest Portal
Layout:

Simple, minimal design
Visit request form
Status check (by request ID)
QR display when approved

Key elements:

Clear form with validation
Status timeline (Submitted → Approved → Valid)
Printable QR pass


8. Motion & Interaction
8.1 Transitions

Copy to clipboard
Insert at cursor
/* Default transition */
--transition-fast: 100ms ease;
--transition-base: 150ms ease;
--transition-slow: 200ms ease;

8.2 Animation Rules

DO animate:

Hover states (opacity, border-color)
Focus rings
Dropdown/modal open/close
Page transitions (subtle fade)
Loading skeletons


DON'T animate:

Elements on page load (no entrance animations)
Scroll-triggered animations
Decorative flourishes
Background effects



8.3 Loading States

Copy to clipboard
Insert at cursor
/* Skeleton loader */
.skeleton {
  background: var(--muted);
  border-radius: 4px;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.7; }
}

Rules:

Skeletons should match the shape of content they replace
Use for any async data fetch
Show immediately, don't wait


9. Responsive Breakpoints

Copy to clipboard
Insert at cursor
--breakpoint-sm:  640px   /* Mobile landscape */
--breakpoint-md:  768px   /* Tablet */
--breakpoint-lg:  1024px  /* Desktop */
--breakpoint-xl:  1280px  /* Large desktop */

9.1 Mobile Adaptations

Sidebar collapses to hamburger menu
Stat cards stack vertically
Tables become card lists
QR scanner goes full-screen

9.2 Priority

Must work on mobile: Student dashboard, QR scanner, Guest portal
Desktop-first acceptable: Admin dashboard, Reports, Room allocation


10. Accessibility
10.1 Requirements

All interactive elements keyboard accessible
Focus rings visible (3px accent ring)
Color contrast minimum 4.5:1 for text
Form inputs have visible labels
Error states announced to screen readers

10.2 Color Contrast Check



Combination
Ratio
Pass?



text-primary on base
19.5:1
✅


text-secondary on base
7.2:1
✅


text-tertiary on base
4.8:1
✅


accent on base
4.6:1
✅


success text on success bg
5.1:1
✅



11. File Structure

Copy to clipboard
Insert at cursor
src/
├── app/
│   ├── (auth)/
│   │   ├── sign-in/
│   │   └── sign-up/
│   ├── (dashboard)/
│   │   ├── student/
│   │   ├── warden/
│   │   ├── admin/
│   │   ├── security/
│   │   └── guest/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                    # Base components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── table.tsx
│   │   └── skeleton.tsx
│   ├── layout/                # Layout components
│   │   ├── sidebar.tsx
│   │   ├── header.tsx
│   │   └── dashboard-shell.tsx
│   ├── ai/                    # AI-specific components
│   │   ├── reasoning-trace.tsx
│   │   ├── insight-card.tsx
│   │   └── verification-result.tsx
│   └── features/              # Feature components
│       ├── complaints/
│       ├── leave/
│       ├── rooms/
│       └── scanner/
├── lib/
│   ├── utils.ts
│   └── cn.ts                  # classnames utility
└── styles/
    └── globals.css


12. Implementation Checklist
Phase 1: Foundation

 Set up Tailwind with custom theme
 Create base UI components (Button, Card, Input, Badge)
 Build DashboardShell layout
 Implement Sidebar with role-based navigation

Phase 2: Core Pages

 Student dashboard
 Complaint form with AI classification display
 Leave request form
 Warden approval interface

Phase 3: AI Components

 AI Reasoning Trace component
 AI Insight Card component
 Gate Verification Result component

Phase 4: Security & Scanner

 QR code generation
 QR scanner interface
 Verification flow with AI trace

Phase 5: Admin & Reports

 Admin dashboard with charts
 Monthly report generation
 Report display/export

Phase 6: Polish

 Loading skeletons for all async content
 Empty states with helpful messages
 Error states and fallbacks
 Mobile responsiveness pass


13. Quality Checklist
Before considering any page complete:

 Uses only defined colors (no arbitrary values)
 Typography follows the scale
 Spacing uses 8px grid
 Interactive elements have hover/focus states
 Loading state exists for async content
 Empty state exists for zero-data scenarios
 Error state handles failures gracefully
 Works on mobile (if required for that page)
 No console errors
 Keyboard navigable