# MediCore Pro — Healthcare Management Demo

MediCore Pro is a premium clinic and hospital management interface built as a flagship frontend portfolio project.

> **This is a frontend-only portfolio demo using mock healthcare data and localStorage. It is not connected to any real hospital system, database, authentication service, payment gateway, or medical records platform.**

All patients, appointments, doctors, bills, medicines, laboratory tests, staff members, and reports are fictional.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Administrator | `admin@medicore.app` | `demo123` |
| Doctor | `doctor@medicore.app` | `demo123` |
| Receptionist | `reception@medicore.app` | `demo123` |

## Features

- Role-aware demo navigation and local session persistence
- Healthcare operations dashboard with appointments, mock revenue, and activity
- Local patient, appointment, and pharmacy CRUD workflows
- Doctor schedules, fictional billing, laboratory tracking, staff, and analytics
- Search, pagination, status updates, modals, confirmation dialogs, and toasts
- Light, dark, and system themes
- Responsive sidebar, tables, charts, forms, loading, and empty states
- Explicit Demo Mode labeling and healthcare-data disclaimers

## Architecture

```text
src/
  components/     # Auth, layout, and reusable UI primitives
  data/           # Structured fictional Indian healthcare data
  pages/          # Lazy-loaded healthcare modules
  services/       # Browser persistence boundary
  store/          # Zustand local state and CRUD actions
  types/          # Strict healthcare demo models
```

Persistence is isolated from presentation so a real backend adapter could be introduced later. No backend code is included in this demo.

## Stack

React, TypeScript, Vite, Tailwind CSS, React Router, Zustand, TanStack Table, Recharts, Framer Motion, Lucide, Sonner, React Hook Form, Zod, and date-fns.

## Installation

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. No environment variables or API keys are required.

## Production checks

```bash
npm run lint
npm run build
```

## Deployment

Deploy directly to Vercel using the default Vite configuration. The included rewrite configuration supports client-side routes.

## Screenshots

Add dashboard, patient workflow, appointment management, and responsive mobile screenshots after deployment.

## Future backend integration

A future production system would require audited security, healthcare compliance review, encrypted infrastructure, strict access controls, immutable audit logs, and approved integrations. None of those are simulated as real services here.
