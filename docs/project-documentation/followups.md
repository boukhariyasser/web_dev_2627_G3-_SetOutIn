# Doctor follow-up workflow

The existing follow-up feature is integrated into the Doctor workspace at `pages/doctor/follow-ups.html`. Its behavior is in `assets/js/pages/doctor/followups.js`, and it reads the shared records in `assets/js/data/data.js`.

## Shared data

`siteData.followUpTasks` stores `id`, `patientId`, `date` (YYYY-MM-DD), `time` (HH:MM), `reason`, and `status` (`pending`, `confirmed`, or `completed`). Patient names and identifiers come from `siteData.patients`; the follow-up feature does not maintain a separate patient list.

## Existing interactions

- Search filters follow-ups by patient, reason, or patient ID.
- Status chips filter the list; summary cards show totals.
- The details dialog can change status.
- The form requires a patient, date, time, and reason, and rejects an occupied time slot.
- Changes are stored in browser local storage so the Patient Health File can display the same follow-up tasks.

This remains a static front-end demonstration. It has no backend or server-side persistence.
