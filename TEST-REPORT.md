# Historical Shifaa Lab 6 Test Report

> This report records the earlier Lab 6 snapshot. Its browser results are not verification of the current reorganized branch.

## Automated checks passed

- Every JavaScript file passes `node --check`.
- `siteData` loads with three accounts, five patients, three documents and four timeline events.
- `findAccount("samir", "doctor123")` returns the doctor account.
- `findAccount("samir", "wrong-password")` returns `undefined`.
- `simulateLogin()` returns success for the valid demo credentials and failure for the invalid credentials.
- Both full pages load in Chromium with no JavaScript runtime errors.
- Both Week 7-only pages load with no JavaScript runtime errors and do not load `interactions.js`.
- Week 7 `app.js` files contain no `addEventListener()` and no `createElement()`.
- Doctor browser tests passed: initial patient list, search, completed filter, name sort, adding a patient, pagination and profile dialog.
- Patient browser tests passed: tab switching, document and timeline list creation, document preview, unavailable-document feedback and Help dialog.
- All four page variants were checked at 1440, 1024, 768, 390 and 320 CSS pixels. Document and body widths matched each viewport, so the pages did not introduce page-level horizontal overflow at those widths.
- The current application references the official logo at `assets/images/logo/mainlogo.png`. This repository reference audit is static; the current rendered image was not browser-tested.
- HTML, CSS and JavaScript source files contain no comments.
- All local HTML asset references resolve to existing package files.
- The final ZIP passes `unzip -t`.

## Demo boundaries

The package is a static front-end project. Added patients remain in the current JavaScript page session and disappear after refresh. There is no backend, database, persistent storage, real login session or real medical-document storage. Document previews show sample descriptions and do not download real PDFs. The supplied passwords are demo values only.

## Team workflow still required

The ZIP is a standalone working copy. Branch creation, commits, pull requests, teammate review and the required tag must be completed in the team's actual Git repository.
