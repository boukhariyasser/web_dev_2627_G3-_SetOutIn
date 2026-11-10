# Shifaa — Lab 6 code map

This package keeps Week 7 and Week 8 in separate JavaScript files. The source code contains no explanatory comments; this file documents where each requirement is implemented.

## Pages

| Page | Full version | Week 7-only version |
|---|---|---|
| Doctor → Patients | `doctor-patients/index.html` | `week7/doctor-patients.html` |
| Patient → My Health File | `patient-my-health-file/index.html` | `week7/my-health-file.html` |

The Week 7-only pages load `data.js`, `auth.js` and the matching `app.js`. They do not load `interactions.js`, so no event listener or `createElement()` code is run on those pages.

## Shared files

| File | Lab purpose | Main items |
|---|---|---|
| `js/data.js` | Task 2 | `siteData` with `accounts`, `patients`, `patientProfile`, `healthInformation`, `documents`, `followUpTasks`, `timelineEvents` |
| `js/auth.js` | Task 3 login preparation and Week 8 simulation | `findAccount()`, `simulateLogin()` |
| `assets/logo.svg` | Supplied project logo | Original uploaded Shifaa SVG |

## Week 7 — Tasks 1–3

| Page file | DOM selection and filling |
|---|---|
| `doctor-patients/js/app.js` | `querySelector()`, `querySelectorAll()`, `forEach()`, `textContent`, `dataset`, `classList`, `filter()`, computed patient and active-referral counts |
| `patient-my-health-file/js/app.js` | Patient identity, `healthInformation`, document placeholders, timeline placeholders, `textContent`, `dataset`, `classList`, available-document count |

Both Week 7 `app.js` files contain no `addEventListener()` and no `createElement()`.

## Week 8 — Tasks 4–6

| Page file | Interaction and dynamic elements |
|---|---|
| `doctor-patients/js/interactions.js` | `createPatientRow()`, `fillPatientRow()`, `buildInitialDirectoryWithCreateElement()`, search, filters, sorting, pagination, profile dialog, add-patient validation, `push()`, toast messages |
| `patient-my-health-file/js/interactions.js` | `createOverviewDocument()`, `createDocumentListRow()`, `createTimelineEvent()`, tab click and keyboard events, document actions, information dialogs, Help dialog |

## Demonstration commands

Open a complete page and use the browser Console:

```js
siteData
siteData.patients
siteData.documents
findAccount("samir", "doctor123")
findAccount("samir", "wrong-password")
simulateLogin("samir", "doctor123")
```

On the Doctor page, test the search field, filter, sort selector, page arrows, View profile and Add patient. On My Health File, test every tab, Medical info actions, available documents, the unavailable Lab report and Help.

## Scope and limits

The app is a static front-end lab project. There is no API, database, persistent browser storage or real authentication. New doctor-directory entries stay in memory until refresh. The document previews display sample descriptions; they do not open real medical PDFs. Navigation links outside the two included screens show a demo message. Git commits, branch creation, pull requests and tagging must be carried out in the team's actual repository.
