"use strict";

const visits = [
  { id: 1, date: "2026-11-02", time: "10:30", name: "Ahmed Benali", initials: "AB", reason: "Follow-up consultation", clinician: "Dr. Samir Bensaid", note: "Patient reports steady improvement since the previous visit." },
  { id: 2, date: "2026-11-02", time: "11:00", name: "Lima Haddad", initials: "LH", reason: "Referral review", clinician: "Dr. Samir Bensaid", note: "Reviewed the specialist referral and next steps." },
  { id: 3, date: "2026-11-02", time: "14:15", name: "Yacine Karim", initials: "YK", reason: "General consultation", clinician: "Dr. Samir Bensaid", note: "Routine clinical encounter recorded." },
  { id: 4, date: "2026-11-02", time: "15:30", name: "Meriem Ali", initials: "MA", reason: "Results discussion", clinician: "Dr. Samir Bensaid", note: "Discussed test results with the patient." },
  { id: 5, date: "2026-11-02", time: "16:00", name: "Sara Mansouri", initials: "SM", reason: "Follow-up", clinician: "Dr. Samir Bensaid", note: "Follow-up visit completed." },
  { id: 6, date: "2026-11-05", time: "09:30", name: "Sarah Ahmed", initials: "SA", reason: "Medication review", clinician: "Dr. Samir Bensaid", note: "Reviewed current treatment plan." },
  { id: 7, date: "2026-11-12", time: "11:00", name: "Nadia Haddad", initials: "NH", reason: "General consultation", clinician: "Dr. Samir Bensaid", note: "Clinical review recorded." },
  { id: 8, date: "2026-11-18", time: "14:00", name: "Amine Karim", initials: "AK", reason: "Results discussion", clinician: "Dr. Samir Bensaid", note: "Discussed follow-up test results." },
  { id: 9, date: "2026-11-30", time: "10:00", name: "Mohamed Amrani", initials: "MA", reason: "Follow-up", clinician: "Dr. Samir Bensaid", note: "Follow-up visit recorded." },
];

const $ = (selector) => document.querySelector(selector);
const monthLabel = $(".calendar-month");
const calendarDays = $("#calendar-days");
const visitsList = $("#visits-list");
const selectedDateLabel = $("#selected-date-label");
const calendarSummary = $("#calendar-summary");
const dayTitle = $("#day-title");
const dayCount = $("#day-count");
const emptyDay = $("#empty-day");
const searchInput = $("#patient-search");
const encounterDialog = $("#encounter-dialog");
const encounterForm = $("#encounter-form");
const detailDialog = $("#detail-dialog");
const detailBody = $("#detail-body");
let visibleMonth = new Date(2026, 10, 1);
let selectedDate = new Date(2026, 10, 2);
let nextId = 10;

const pad = (number) => String(number).padStart(2, "0");
const isoDate = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const dateFromISO = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};
const formatDate = (date, options) => new Intl.DateTimeFormat("en-GB", options).format(date);
const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");

function renderCalendar() {
  monthLabel.textContent = formatDate(visibleMonth, { month: "long", year: "numeric" });
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const firstDayOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  calendarDays.replaceChildren();
  calendarDays.setAttribute("aria-label", formatDate(visibleMonth, { month: "long", year: "numeric" }));

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(year, month, 1 - firstDayOffset + index);
    const iso = isoDate(date);
    const inMonth = date.getMonth() === month;
    const hasVisits = visits.some((visit) => visit.date === iso);
    const isSelected = iso === isoDate(selectedDate);
    const isToday = iso === isoDate(new Date());
    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";
    button.textContent = String(date.getDate());
    button.setAttribute("role", "gridcell");
    button.setAttribute("aria-label", `${formatDate(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}${hasVisits ? ", has recorded visits" : ""}`);
    button.setAttribute("aria-pressed", String(isSelected));
    if (!inMonth) button.classList.add("calendar-day--outside");
    if (isSelected) button.classList.add("calendar-day--selected");
    if (isToday) button.classList.add("calendar-day--today");
    if (hasVisits) button.classList.add("calendar-day--has-visits");
    button.addEventListener("click", () => {
      selectedDate = date;
      visibleMonth = new Date(date.getFullYear(), date.getMonth(), 1);
      render();
    });
    calendarDays.append(button);
  }
}

function renderVisits() {
  const dateKey = isoDate(selectedDate);
  const allDayVisits = visits.filter((visit) => visit.date === dateKey).sort((a, b) => a.time.localeCompare(b.time));
  const query = searchInput.value.trim().toLowerCase();
  const matches = allDayVisits.filter((visit) => `${visit.name} ${visit.reason} ${visit.clinician}`.toLowerCase().includes(query));
  const dayLabel = formatDate(selectedDate, { day: "2-digit", month: "long" });

  dayTitle.textContent = `Visits recorded on ${dayLabel}`;
  selectedDateLabel.textContent = formatDate(selectedDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  calendarSummary.textContent = `${formatDate(selectedDate, { weekday: "long", day: "2-digit", month: "long" })} · ${allDayVisits.length} recorded ${allDayVisits.length === 1 ? "visit" : "visits"}`;
  dayCount.textContent = `${matches.length} ${matches.length === 1 ? "visit" : "visits"}`;
  visitsList.replaceChildren();

  matches.forEach((visit) => {
    const row = document.createElement("article");
    row.className = "visit";
    const time = document.createElement("span");
    time.className = "visit__time";
    time.textContent = visit.time;
    const avatar = document.createElement("span");
    avatar.className = "visit__avatar";
    avatar.textContent = visit.initials;
    const details = document.createElement("span");
    details.className = "visit__details";
    const name = document.createElement("strong");
    name.textContent = visit.name;
    const reason = document.createElement("span");
    reason.textContent = visit.reason;
    details.append(name, reason);
    const link = document.createElement("button");
    link.className = "visit-details-link";
    link.type = "button";
    link.innerHTML = "Details <span aria-hidden=\"true\">→</span>";
    link.addEventListener("click", () => showDetails(visit));
    row.append(time, avatar, details, link);
    visitsList.append(row);
  });

  emptyDay.hidden = matches.length > 0;
  if (allDayVisits.length && !matches.length && query) {
    emptyDay.querySelector("strong").textContent = "No visits match your search";
    emptyDay.querySelector("p").textContent = "Try another patient name or visit type.";
  } else {
    emptyDay.querySelector("strong").textContent = "No visits recorded for this day";
    emptyDay.querySelector("p").textContent = "Select another date or record a new encounter.";
  }
}

function render() {
  renderCalendar();
  renderVisits();
}

function showDetails(visit) {
  $("#detail-title").textContent = visit.name;
  detailBody.replaceChildren();
  const entries = [
    ["Visit date", formatDate(dateFromISO(visit.date), { weekday: "long", day: "numeric", month: "long", year: "numeric" })],
    ["Time", visit.time],
    ["Visit type", visit.reason],
    ["Clinician", visit.clinician],
    ["Clinical note", visit.note || "No note added."],
  ];
  entries.forEach(([label, value]) => {
    const row = document.createElement("div");
    row.className = "detail-line";
    const labelNode = document.createElement("span");
    labelNode.textContent = label;
    const valueNode = document.createElement("strong");
    valueNode.textContent = value;
    row.append(labelNode, valueNode);
    detailBody.append(row);
  });
  detailDialog.showModal();
}

$("#previous-month").addEventListener("click", () => moveMonth(-1));
$("#next-month").addEventListener("click", () => moveMonth(1));
$("#today-button").addEventListener("click", () => {
  selectedDate = new Date();
  visibleMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  render();
});
searchInput.addEventListener("input", renderVisits);

function moveMonth(offset) {
  const nextMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + offset, 1);
  const day = Math.min(selectedDate.getDate(), new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 0).getDate());
  visibleMonth = nextMonth;
  selectedDate = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), day);
  render();
}

$("#record-button")?.addEventListener("click", () => {
  if (!encounterForm || !encounterDialog) return;

  encounterForm.elements.date.value = isoDate(selectedDate);
  encounterForm.elements.time.value = "09:00";
  encounterDialog.showModal();
});

$("#close-dialog")?.addEventListener("click", () => encounterDialog?.close());
$("#cancel-dialog")?.addEventListener("click", () => encounterDialog?.close());
$("#close-detail")?.addEventListener("click", () => detailDialog?.close());

encounterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!encounterForm.reportValidity()) return;
  const values = new FormData(encounterForm);
  const name = String(values.get("patient")).trim();
  const date = String(values.get("date"));
  visits.push({
    id: nextId++,
    date,
    time: String(values.get("time")),
    name,
    initials: initials(name),
    reason: String(values.get("reason")),
    clinician: "Dr. Samir Bensaid",
    note: "Encounter recorded during this demo session.",
  });
  selectedDate = dateFromISO(date);
  visibleMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  searchInput.value = "";
  encounterForm.reset();
  encounterDialog.close();
  render();
});

render();
