"use strict";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_SHORT = MONTHS;
// Referral status -> label + CSS class (the CSS decides the look)
const STATUS = {
  waiting:   { label: "Awaiting response", className: "status--waiting" },
  accepted:  { label: "Accepted",          className: "status--accepted" },
  progress:  { label: "In progress",       className: "status--progress" },
  completed: { label: "Completed",         className: "status--completed" },
};

// Create an element with an optional class and an optional text (textContent = safe)
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function findById(list, id) {
  return list.find((item) => item.id === id);
}

// "2026-10-22" -> { day: "22", month: "Oct" }
function dateParts(iso) {
  const [, month, day] = iso.split("-").map(Number);
  return { day: String(day).padStart(2, "0"), month: MONTHS[month - 1] };
}

function formatShortDate(iso) {
  const { day, month } = dateParts(iso);
  return `${day} ${month}`;
}

/* Encounter helpers */

// Date utilities
function pad(n, size) {
    return String(n).padStart(size || 2, "0");
}

function parseDate(iso) {
    const p = iso.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
}

function todayISO() {
    const t = new Date();
    return t.getFullYear() + "-" +
        pad(t.getMonth() + 1) + "-" +
        pad(t.getDate());
}

// Patient lookup
function findPatient(id) {
    return siteData.patients.find(function (p) {
        return p.id === id;
    });
}

// Encounter storage
const SAVED_KEY = "shifaaSavedEncounters";

function getSavedEncounters() {
    try {
        return JSON.parse(localStorage.getItem(SAVED_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function getAllEncounters() {
    return siteData.encounters.concat(getSavedEncounters());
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
    } catch (e) {
        return false;
    }
}

// Message display
function showMessage(box, text, kind) {
    box.className = "form-message form-message--" + kind;
    box.textContent = text;
    box.hidden = false;
}

// Show the logged-in user's name in the top bar
function showUserName(user) {
  if (!user) return;
  document.querySelectorAll(".account span").forEach((label) => { label.textContent = user.name; });
  document.querySelectorAll(".account-button").forEach((button) => {
    const name = button.querySelector("#header-patient-name, [data-account-name]");
    if (name) {
      name.textContent = user.name;
      return;
    }
    const arrow = button.querySelector("svg") || button.querySelector("span[aria-hidden='true']") || button.querySelector("span:last-child");
    button.replaceChildren(document.createTextNode(`${user.name} `));
    if (arrow) button.append(arrow);
  });
}

function findReferral(id) {
    return siteData.referrals.find(function (r) {
        return r.code === id || r.id === id;
    });
}

function sortedEncounters() {
    return getAllEncounters().sort(function (a, b) {
        return (b.date + b.time).localeCompare(a.date + a.time);
    });
}

function findEncounter(id) {
    return getAllEncounters().find(function (e) {
        return e.id === id;
    });
}

function statusBadge(label, modifier) {
    const s = el("span", "status status--" + modifier);
    s.append(el("span", "status__dot"), label);
    return s;
}
