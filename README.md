<<<<<<< HEAD
# Shifaa — Lab 6 Front-End Package

This package contains two Shifaa screens recreated from the supplied Figma file and the supplied Shifaa SVG logo. It uses plain HTML, CSS and JavaScript. It does not use React, Tailwind, a bundler or external JavaScript packages.

## Start here

1. Extract the ZIP.
2. Open `Shifaa-My-Pages/index.html` in a browser.
3. Choose a complete interactive page or a Week 7-only demonstration.
4. Use a local server if your browser restricts local files. From this folder, run `python -m http.server 8000`, then open `http://localhost:8000`.

## Included pages

- Doctor Workspace → Patients
- Patient Space → My Health File

Each page has its own HTML, CSS and JavaScript files. The shared data and authentication helpers are in the root `js` folder. The original uploaded logo is stored as `assets/logo.svg` and used on the launch page and both app sidebars.

## Responsive behavior

The desktop layout keeps the Figma workspace proportions, sidebar, top bar, typography, colors, spacing and cards. At tablet widths the sidebars collapse to icon navigation while keeping the full logo visible. At phone widths the toolbars wrap, the patient directory turns into readable stacked cards, health cards become one column, tabs wrap into usable groups and the care timeline becomes a vertical list. The page layouts are designed for narrow screens down to 320 CSS pixels.

## Code structure

```text
Shifaa-My-Pages/
├── index.html
├── assets/
│   └── logo.svg
├── js/
│   ├── data.js
│   └── auth.js
├── doctor-patients/
│   ├── index.html
│   ├── css/styles.css
│   └── js/
│       ├── app.js
│       └── interactions.js
├── patient-my-health-file/
│   ├── index.html
│   ├── css/styles.css
│   └── js/
│       ├── app.js
│       └── interactions.js
├── week7/
│   ├── doctor-patients.html
│   └── my-health-file.html
├── README.md
├── TASKS.md
├── LAB6-CODE-MAP.md
├── LEARNING-GUIDE-AR.md
└── TEST-REPORT.md
```

## Script order

Each complete page loads:

```html
<script src="../js/data.js" defer></script>
<script src="../js/auth.js" defer></script>
<script src="js/app.js" defer></script>
<script src="js/interactions.js" defer></script>
```

- `data.js` defines `siteData`.
- `auth.js` defines account lookup and a console-only login simulation.
- `app.js` contains the Week 7 data-to-DOM task.
- `interactions.js` contains the Week 8 dynamic lists and event behavior.

The Week 7-only pages omit `interactions.js` completely. They are the clean demonstration of Tasks 1–3 and do not need source-code comments to disable later behavior.

## Data keys in `siteData`

| Key | Type | Meaning |
|---|---|---|
| `accounts` | Array of objects | Three demo accounts. Every account has `id`, `name`, `address`, `email`, `username` and `password`, plus `role`. |
| `patients` | Array of objects | Patient rows for Doctor → Patients, including patient ID, name, initials, activity, encounter, referral status, ordering value and avatar style. |
| `patientProfile` | Object | Patient identity shown in My Health File. |
| `healthInformation` | Array of objects | Medical information attached to a patient ID. |
| `documents` | Array of objects | Document names, type, availability, action label and sample description. |
| `followUpTasks` | Array | Follow-up task records; initially empty because the sample screen has an empty follow-up state. |
| `timelineEvents` | Array of objects | Consultation, referral, review and appointment events. |

Every object in a list has a stable `id` and a consistent set of keys for that list. Numeric values are numbers, not numeric strings.

## Week 7 requirements

- Task 1: both requested pages are included and identified as dynamic pages in `TASKS.md`.
- Task 2: one shared `siteData` object is stored in `js/data.js`; all data keys are documented above and in `LAB6-CODE-MAP.md`.
- Task 3: `app.js` uses the required DOM selectors and fills existing HTML structure. It uses `textContent`, `dataset`, `classList`, loops and computed values. It does not use events or `createElement()`.
- Login preparation: `findAccount(username, password)` returns a matching account object or `undefined`.

## Week 8 functionality

Doctor Patients supports search from both search boxes, status filters, sorting, pagination, profile preview, add-patient dialog, duplicate-ID checking, required fields, dynamically created rows and feedback messages.

My Health File supports all tabs, keyboard navigation between tabs, details for medications and notes, available-document previews, unavailable-document feedback, dynamic document and timeline lists, a Help dialog and account feedback.

## Console checks

```js
siteData
siteData.patients
siteData.documents
findAccount("samir", "doctor123")
findAccount("samir", "wrong-password")
simulateLogin("samir", "doctor123")
simulateLogin("samir", "wrong")
```

## Demo and security limits

All names and records are fictional. This is not a real clinical system. There is no backend, database, server authentication, persistent storage or real document upload. Demo passwords are intentionally simple and must never be used for real accounts. New patients added through the form remain in memory only and disappear after a refresh. Document previews show sample text, not a real medical PDF.

## Git requirements

The ZIP is a standalone copy and has not been pushed to the team's repository. Branches, commits, reviewed pull requests and the required tag must be created in the actual team repository.
=======
# Shifa (شفاء) — Web Development Lab 1

**Institution:** National School of Artificial Intelligence (ENSIA)  
**Course:** Web Development Lab 1  
**Academic year:** 2026–2027  
**Group:** G3  
**Team name:** Set-Out-In  
**Repository:** [web_dev_2627_G3-_SetOutIn](https://github.com/boukhariyasser/web_dev_2627_G3-_SetOutIn)

## Team members
- Boukhari Yasser Abdallah
- Belabbas Alaa
- Benabdelkrim Israa
- Fateh Chiraz Hadil
- Benaziza Selma

## Project
Shifa is a healthcare services platform that helps patients discover healthcare services, manage appointment requests, receive reminders, and track follow-up tasks. Healthcare providers can publish services, manage availability and bookings, and assign follow-up tasks.

## Contents
- `IDEA.md` — project description, problem statement, services, roles, privileges, and scope.
- `TEAM.md` — team details and a suggested contribution log.
- `docs/empathy-map.md` — template to document at least two real user interviews.
- `docs/empathy-map.png` — visual empathy-map template.
- `docs/brainstorming-board.md` — five candidate ideas and a record for the real team session.
- `docs/brainstorming-board.png` — visual overview of candidate ideas.
- `docs/scoring-matrix.md` — provisional example scores and a section for the team's actual evaluation.
- `UPLOAD_TO_GITHUB.md` — manual upload instructions for GitHub's website.

>>>>>>> origin/yasser
