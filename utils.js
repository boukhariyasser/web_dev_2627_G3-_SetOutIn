"use strict";
/* Small helpers shared by the four pages. Load after data.js. */

const MONTHS_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONTHS_LONG  = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_LONG    = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const SAVED_KEY    = "shifaaSavedEncounters";

function pad(n, size) { return String(n).padStart(size || 2, "0"); }

function parseDate(iso) {
  const p = iso.split("-").map(Number);
  return new Date(p[0], p[1] - 1, p[2]);
}
function formatDayMonth(iso) {            // 02 Nov
  const d = parseDate(iso);
  return pad(d.getDate()) + " " + MONTHS_SHORT[d.getMonth()];
}
function formatShortDate(iso) {           // 22 Oct 2026
  return formatDayMonth(iso) + " " + parseDate(iso).getFullYear();
}
function formatLongDate(iso) {            // Monday, 02 November 2026
  const d = parseDate(iso);
  return DAYS_LONG[d.getDay()] + ", " + pad(d.getDate()) + " " + MONTHS_LONG[d.getMonth()] + " " + d.getFullYear();
}
function todayISO() {
  const t = new Date();
  return t.getFullYear() + "-" + pad(t.getMonth() + 1) + "-" + pad(t.getDate());
}
function addMinutes(time, n) {            // "10:30" + 1 -> "10:31"
  const p = time.split(":").map(Number);
  const total = (p[0] * 60 + p[1] + n) % 1440;
  return pad(Math.floor(total / 60)) + ":" + pad(total % 60);
}

/* Create an element with an optional class and text. */
function el(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}
function statusBadge(label, modifier) {
  const s = el("span", "status status--" + modifier);
  s.append(el("span", "status__dot"), label);
  return s;
}
/* Show a message (error / success) in an element with role="alert". */
function showMessage(box, text, kind) {
  box.className = "form-message form-message--" + kind;
  box.textContent = text;
  box.hidden = false;
}

/* Lookups */
function findPatient(id)  { return siteData.patients.find(function (p) { return p.id === id; }); }
function findReferral(id) { return siteData.referrals.find(function (r) { return r.id === id; }); }

/* Encounters = hard-coded ones + the ones saved by encounter.html (simulation). */
function getSavedEncounters() {
  try { return JSON.parse(localStorage.getItem(SAVED_KEY)) || []; }
  catch (e) { return []; }
}
function getAllEncounters() { return siteData.encounters.concat(getSavedEncounters()); }
function sortedEncounters() { // newest first
  return getAllEncounters().sort(function (a, b) {
    return (b.date + b.time).localeCompare(a.date + a.time);
  });
}
function findEncounter(id) {
  return getAllEncounters().find(function (e) { return e.id === id; });
}
function nextEncounterId() {
  const max = getAllEncounters().reduce(function (m, e) {
    return Math.max(m, parseInt(e.id.replace("ENC-", ""), 10));
  }, 0);
  return "ENC-" + pad(max + 1, 5);
}
function saveEncounter(enc) {
  try {
    const saved = getSavedEncounters();
    saved.push(enc);
    localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    return true;
  } catch (e) { return false; }
}
