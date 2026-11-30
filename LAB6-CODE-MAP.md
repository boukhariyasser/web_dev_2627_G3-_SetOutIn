# Shifaa — Lab 6 code map

The integrated Shifaa workspaces retain separate data-rendering (`app.js`) and interaction (`interactions.js`) scripts by role. This map points to their current locations.

## Pages

| Workflow | Integrated Shifaa page | Rendering and interaction scripts |
|---|---|---|
| Doctor → Patients | `pages/doctor/doctor-patients/index.html` | `pages/doctor/doctor-patients/js/app.js`, `pages/doctor/doctor-patients/js/interactions.js` |
| Patient → My Health File | `pages/patient/patient-my-health-file/index.html` | `pages/patient/patient-my-health-file/js/app.js`, `pages/patient/patient-my-health-file/js/interactions.js` |

The former Week 7 screens duplicated these workspaces and had placeholder navigation. Their useful DOM-rendering behavior is now part of the integrated pages, which load both rendering and interaction scripts.

## Shared files

| File | Lab purpose | Main items |
|---|---|---|
| `assets/js/data/data.js` | Task 2 | `siteData` with `accounts`, `patients`, `patientProfile`, `healthInformation`, `documents`, `followUpTasks`, `timelineEvents` |
| `assets/js/shared/auth.js` | Task 3 login preparation and Week 8 simulation | `findAccount()`, `simulateLogin()` |
| `assets/images/logo/mainlogo.png` | Supplied project logo | Official Shifaa mainlogo.png image |

## Week 7 — Tasks 1–3

| Page file | DOM selection and filling |
|---|---|
| `pages/doctor/doctor-patients/js/app.js` | `querySelector()`, `querySelectorAll()`, `forEach()`, `textContent`, `dataset`, `classList`, `filter()`, computed patient and active-referral counts |
| `pages/patient/patient-my-health-file/js/app.js` | Patient identity, `healthInformation`, document placeholders, timeline placeholders, `textContent`, `dataset`, `classList`, available-document count |

The original rendering scripts populate the shared HTML; the interaction scripts add event handlers and dynamic elements.

## Week 8 — Tasks 4–6

| Page file | Interaction and dynamic elements |
|---|---|
| `pages/doctor/doctor-patients/js/interactions.js` | `createPatientRow()`, `fillPatientRow()`, `buildInitialDirectoryWithCreateElement()`, search, filters, sorting, pagination, profile dialog, add-patient validation, `push()`, toast messages |
| `pages/patient/patient-my-health-file/js/interactions.js` | `createOverviewDocument()`, `createDocumentListRow()`, `createTimelineEvent()`, tab click and keyboard events, document actions, information dialogs, Help dialog |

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

The app is a static front-end demonstration with no API or database. Demo login is client-side and stores a browser session; new doctor-directory entries remain in memory. Document previews display sample descriptions and do not open real medical PDFs. Navigation now connects the Doctor and Patient role pages in the integrated application. Git commits, branch creation, pull requests and tagging must be carried out in the team's actual repository.
