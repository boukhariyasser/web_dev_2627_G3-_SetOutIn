## siteData keys (js/data.js)
**accounts** (array): `id` number, `name` string, `address` string, `email` string, `username` string, `password` string (simulation only).
**followups** (array): `id` number (unique), `patientNo` number (shown as #0001), `name` string, `date` string "YYYY-MM-DD", `time` string "HH:MM", `reason` string, `status` string: "pending" | "confirmed" | "completed".

## Rules of followups.html
- Search (page or header bar) filters by patient, reason or patient number; a message shows when nothing matches.
- Status chips filter the list; summary cards always show totals computed from the data.
- "Mark as ..." in the details dialog changes the status and re-renders.
- New follow-up: all fields required; two follow-ups cannot share the same date and time (error shown in the dialog).
- Same patient name reuses the same patient number.
