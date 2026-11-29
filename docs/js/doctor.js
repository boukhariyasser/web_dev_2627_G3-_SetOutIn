"use strict";

// ---- Select once, at the top ----
const [referralMetric, visitMetric, followUpMetric] = document.querySelectorAll(".metric-card");
const referralsBody = document.querySelector(".referrals-table tbody");
const visitsList = document.querySelector(".visits-list");
const visitsSubtitle = document.querySelector(".visits-panel .panel__subtitle");
const followUpText = document.querySelector(".followup__main p");
const searchForm = document.querySelector(".search");
const searchInput = document.querySelector("#patient-search");

const doctor = getCurrentUser();
if (doctor && doctor.role === "doctor") showUserName(doctor);

let query = ""; // what the user typed in the search field

// ---- Computed values ----
function setMetric(card, value, description) {
  card.querySelector(".metric-card__value").textContent = value;
  card.querySelector(".metric-card__description").textContent = description;
}

function renderMetrics() {
  const active = siteData.referrals.filter((r) => r.status !== "completed");
  const needResponse = active.filter((r) => r.status === "waiting");
  const visitsToday = siteData.visits.filter((v) => v.date === siteData.today);
  const openFollowUps = siteData.followUps.filter((f) => !f.done);
  const overdue = openFollowUps.filter((f) => f.due < siteData.today); // ISO dates compare as text

  setMetric(referralMetric, active.length, `${needResponse.length} need a response`);
  setMetric(visitMetric, visitsToday.length, `Today · ${visitsToday.length} recorded visits`);
  setMetric(followUpMetric, openFollowUps.length, overdue.length > 0 ? "Review required" : "All on track");

  followUpText.textContent =
    `${openFollowUps.length - overdue.length} upcoming tasks · ${overdue.length} overdue. ` +
    "Review each patient file to record the next action.";
}

// ---- Referrals table ----
function createStatus(statusKey) {
  const info = STATUS[statusKey];
  const span = el("span", `status ${info.className}`);
  span.append(el("span", "status__dot"), info.label);
  return span;
}

function createReferralRow(referral) {
  const patient = findById(siteData.accounts, referral.patientId);
  const tr = document.createElement("tr");
  tr.dataset.id = referral.id;

  const date = document.createElement("time");
  date.dateTime = referral.updated;
  date.textContent = formatShortDate(referral.updated);

  const dateCell = document.createElement("td");
  dateCell.append(date);
  const statusCell = document.createElement("td");
  statusCell.append(createStatus(referral.status));

  tr.append(el("td", "patient-name", patient.name), el("td", "", referral.doctor), dateCell, statusCell);
  return tr;
}

function createEmptyRow(message) {
  const tr = document.createElement("tr");
  const td = el("td", "", message);
  td.colSpan = 4;
  tr.append(td);
  return tr;
}

function renderReferrals() {
  const q = query.toLowerCase();
  let items = [...siteData.referrals].sort((a, b) => b.updated.localeCompare(a.updated));

  if (q) {
    // Search: patient name or receiving doctor
    items = items.filter((r) => {
      const patient = findById(siteData.accounts, r.patientId);
      return patient.name.toLowerCase().includes(q) || r.doctor.toLowerCase().includes(q);
    });
  } else {
    items = items.slice(0, 4); // "Recent referrals"
  }

  referralsBody.replaceChildren(
    ...(items.length > 0 ? items.map(createReferralRow) : [createEmptyRow("No referral matches your search.")])
  );
}

// ---- Recent visits ----
function createVisit(visit) {
  const patient = findById(siteData.accounts, visit.patientId);
  const initials = patient.name.split(" ").map((w) => w[0]).join("").slice(0, 2);

  const li = el("li", "visit");
  li.dataset.id = visit.id;

  const time = el("time", "visit__time", visit.time);
  time.dateTime = visit.time;

  const avatar = el("span", "visit__avatar", initials);
  avatar.setAttribute("aria-hidden", "true");

  const details = el("div", "visit__details");
  details.append(el("strong", "", patient.name), el("span", "", visit.type));

  li.append(time, avatar, details);
  return li;
}

function renderVisits() {
  const today = siteData.visits
    .filter((v) => v.date === siteData.today)
    .sort((a, b) => a.time.localeCompare(b.time));
  const latest = today.slice(-3); // the 3 most recent of the day

  visitsSubtitle.textContent = `Showing ${latest.length} most recent of ${today.length} recorded today.`;
  visitsList.replaceChildren(...latest.map(createVisit));
}

// ---- Events ----
searchForm.addEventListener("submit", (e) => e.preventDefault());
searchInput.addEventListener("input", () => {
  query = searchInput.value.trim(); // 1. change the state
  renderReferrals();                // 2. show it again
});

renderMetrics();
renderReferrals();
renderVisits();
