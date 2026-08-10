# Aster House Engineering Suite

A responsive hotel maintenance checklist and asset inspection management prototype built for hotel administrators, maintenance managers and technicians.

## Run locally

```bash
npm install
npm run dev
```

The Vite server is configured for Arena previews and binds to `0.0.0.0`.

## Included workflow

- Engineering dashboard with live-looking completion, fault priority, activity and asset health visualisations
- Today / My Tasks view with generated assignments, due states and technician shift summary
- Mobile-first inspection workflow with Pass, Fail, Needs Attention and N/A results
- Mandatory item validation, required comments for failed items, evidence photo capture and automatic fault creation
- Fault management with priorities, statuses, assignments, corrective-action review and recurring issue signals
- QR-ready asset register with 112 demo assets, maintenance history and QR label preview
- 20 demo guest rooms, mapped hotel areas, five reusable checklist templates and preventive maintenance schedules
- Reports with date/area/technician filters, live demo metrics, print-to-PDF and CSV / Excel-compatible exports
- Users, roles, hotel settings, notification panel and immutable-looking audit trail surfaces
- Local persistence with `localStorage`, connection status indicator and a service-worker shell cache for offline-ready inspection drafts

The app is intentionally client-first so the demo is immediately usable without a backend. The persistence layer is isolated in `src/main.js` and can be replaced with API/database calls when multi-property authentication and server-side tenancy are added.
