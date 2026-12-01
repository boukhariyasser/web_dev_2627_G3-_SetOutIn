"use strict";

// ---- Who is the patient? (login session, or Ahmed for the demo) ----
const sessionUser = getCurrentUser();
const patient = sessionUser && sessionUser.role === "patient" ? sessionUser : findById(siteData.accounts, 2);
showUserName(patient);

// ---- Select once ----
const greeting = document.querySelector("#patient-title");
const referralDescription = document.querySelector(".patient-referral__description");
const referralNext = document.querySelector(".patient-referral__next");
const referralStatus = document.querySelector(".patient-referral__status");
const loopSteps = document.querySelectorAll(".care-loop__step");
const visitDate = document.querySelector(".patient-visit__date");
const visitTime = document.querySelector(".patient-visit__time");
const visitType = document.querySelector(".patient-visit__information p");
const visitDoctor = document.querySelector(".patient-visit__doctor");
const timeline = document.querySelector(".patient-timeline");

// Texts and loop progress for each referral status.
// activeStep: index of the active loop step (0-based); 3 = everything done.
const REFERRAL_TEXT = {
  waiting:   { description: "Your referral is awaiting a response from the receiving doctor.", next: "Next: response from the receiving clinic.", activeStep: 1 },
  accepted:  { description: "The receiving doctor accepted your referral.",                    next: "Next: the clinic will confirm your visit.", activeStep: 2 },
  progress:  { description: "Your referral is being handled by the receiving clinic.",          next: "Next: follow the instructions from the clinic.", activeStep: 2 },
  completed: { description: "Your referral is completed.",                                      next: "Next: review the summary with your doctor.", activeStep: 3 },
};

greeting.textContent = `Hello, ${patient.name.split(" ")[0]}`;

// ---- Latest referral + care loop ----
function renderReferral() {
  const latest = siteData.referrals
    .filter((r) => r.patientId === patient.id)
    .sort((a, b) => b.updated.localeCompare(a.updated))[0];
  if (!latest) {
    // New account: replace the demo placeholder text with an honest empty state.
    document.querySelector("#referral-title").textContent = "No active referral";
    referralDescription.textContent = "When your doctor sends a referral, its progress will appear here.";
    referralNext.textContent = "Nothing is needed from you right now.";
    referralStatus.hidden = true;
    document.querySelector(".patient-referral__main .button").hidden = true;
    document.querySelector(".patient-care-loop").hidden = true;
    return;
  }

  const text = REFERRAL_TEXT[latest.status];
  referralDescription.textContent = text.description;
  referralNext.textContent = text.next;
  referralStatus.replaceChildren(el("span", "status__dot"), STATUS[latest.status].label);

  loopSteps.forEach((step, i) => {
    step.classList.toggle("care-loop__step--done", i < text.activeStep);
    step.classList.toggle("care-loop__step--active", i === text.activeStep);
  });
}

// ---- Latest visit ----
function renderLatestVisit() {
  const latest = siteData.visits
    .filter((v) => v.patientId === patient.id)
    .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))[0];
  if (!latest) {
    document.querySelector(".patient-visit__details").hidden = true;
    visitDoctor.textContent = "No visits recorded yet.";
    return;
  }

  const { day, month } = dateParts(latest.date);
  visitDate.dateTime = latest.date;
  visitDate.querySelector("span").textContent = month.toUpperCase();
  visitDate.querySelector("strong").textContent = day;
  visitTime.dateTime = latest.time;
  visitTime.textContent = latest.time;
  visitType.textContent = latest.type;
  visitDoctor.textContent = `Recorded by ${latest.doctor}`;
}

// ---- Timeline (created from the data) ----
function createUpdate(event) {
  const li = el("li", "patient-update");
  li.dataset.id = event.id;

  const date = el("time", "patient-update__date", formatShortDate(event.date));
  date.dateTime = event.date;

  const body = el("div", "patient-update__body");
  body.append(el("h3", "", event.title), el("p", "", event.text));

  li.append(date, body);
  return li;
}

function renderTimeline() {
  const events = siteData.careEvents
    .filter((e) => e.patientId === patient.id)
    .sort((a, b) => a.date.localeCompare(b.date));
  if (events.length === 0) {
    timeline.replaceChildren(el("li", "patient-update-empty", "No care updates yet."));
    return;
  }
  timeline.replaceChildren(...events.map(createUpdate));
}

renderReferral();
renderLatestVisit();
renderTimeline();
