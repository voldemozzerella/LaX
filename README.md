# Northwoods Deal Command Center

A React + Recharts single-page application for monitoring deal quality with an **integrity-first workflow**:

`CRM/Tracker Data -> Integrity Check -> Cleanup Routing -> Readiness Scoring -> Readiness Routing`

The app is designed as an operations control center for Sales, CRM cleanup, onboarding handoff, finance review, and escalation.

## What This App Does

- Runs **CRM Integrity Checks** on each deal before trusting readiness scores.
- Marks scores as **Provisional** until integrity issues are resolved.
- Routes integrity and readiness actions to the right owners:
  - Sales Rep
  - Mark Jensen (CRM cleanup)
  - Jasmine Carter
  - Ethan Brooks
  - Dana Morales
  - Aaron Patel
- Provides 5 views:
  - Executive Dashboard
  - Deal Workspace
  - Deal Detail
  - Scoring Rules
  - Owner Queue

## Tech Stack

- React 19
- Vite
- Tailwind CSS v4 (`@import "tailwindcss"`)
- Recharts

## Prerequisites

- Node.js 18+ (Node 20+ recommended)
- npm

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the app in your browser:

- `http://localhost:5173`

## Production Build

Build for production:

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

## How The Workflow Works

### 1) Integrity First

Before scoring, each deal is checked for:

- Missing/placeholder owner
- Invalid or blank stage
- Invalid status/stage combinations
- Missing core fields (contact, product, amount, term)
- Duplicate-like records (account + product + close date)
- Import-risk indicators (ClearCurrent/import notes)

### 2) Provisional vs Final Scoring

- If `integrityStatus !== "clean"`:
  - Score is shown as **`(Provisional)`**.
  - Final readiness routing is paused.
- If `integrityStatus === "clean"`:
  - Final score is trusted.
  - Readiness routing proceeds.

### 3) Communication Routing

Integrity issues and readiness gaps are mapped to owners with simulated ping states:

- `not_sent -> first_ping_sent -> reminder_sent -> escalated`

No real Slack/email integrations are used.

## Project Structure

```text
.
├── src/
│   ├── App.jsx                     # App entry component
│   ├── DealCommandCenter.jsx       # Main dashboard app
│   ├── main.jsx                    # React mount
│   └── index.css                   # Tailwind import
├── index.html
├── package.json
└── vite.config.js
```

## Seed Data

Seeded deals live in:

- `src/DealCommandCenter.jsx` -> `BASE_DEALS`

Each seeded deal uses a simplified `sharedInfo` shape:

```js
sharedInfo: {
  implementationIncluded: boolean,
  implementationTimeline: string,
  setupReady: boolean,
  ethanAssigned: boolean,
  danaReviewed: boolean,
  financeApprovalNeeded: boolean,
  discountApprovalNeeded: boolean,
  paymentTermsException: boolean
}
```

## Customizing

### Update owners

Edit `OWNER_MAP` in `src/DealCommandCenter.jsx`.

### Add or modify deals

Edit `BASE_DEALS` in `src/DealCommandCenter.jsx`.

### Change scoring behavior

Edit:

- `calculateCommercialScore`
- `calculateOperationalScore`
- `getChecklist`
- `scoreDeal`

### Change integrity behavior

Edit:

- `runIntegrityCheck`
- `buildIntegrityRouting`

## Notes

- App state is in-memory (refresh resets actions like pings/reviews).
- Data is mock/seeded for demo and workflow simulation.
- Charts are implemented with Recharts only.
