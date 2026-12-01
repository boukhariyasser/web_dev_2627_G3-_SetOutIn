"use strict";

// DEMO ONLY: frontend sign-in is a simulation, not security. Anyone can read or
// edit localStorage and the demo passwords in data.js. Never use real data.
// Needs data.js to be loaded first.

const SESSION_KEY = "shifaaUserId";
const HOME_PAGE = { doctor: "doctor.html", patient: "patient.html" };

// Which role each page belongs to. Pages not listed here are public.
const PAGE_ROLE = {
  "doctor.html": "doctor",
  "doctor-patients.html": "doctor",
  "doctor-referrals.html": "doctor",
  "doctor-profile.html": "doctor",
  "appointments.html": "doctor",
  "followups.html": "doctor",
  "notif.html": "doctor",
  "patient.html": "patient",
  "patient-referrals.html": "patient",
  "patient-profile.html": "patient",
  "myhealthfile.html": "patient",
  "my-visits.html": "patient",
  "my-documents.html": "patient",
  "notifpat.html": "patient",
};

const normalizeEmail = (email) => email.trim().toLowerCase();

// ---- Passwords: saved accounts keep a salted hash, never the password ----
const toHex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

async function hashPassword(password, salt) {
  if (!window.crypto || !crypto.subtle) {
    throw new Error("Open the site through http://localhost (XAMPP) to use sign-in.");
  }
  const data = new TextEncoder().encode(`${salt}:${password}`);
  return toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", data)));
}

// ---- Sign in ----
// Accepts an email (or a demo username). Resolves to the account or null.
async function findAccount(identifier, password) {
  const id = normalizeEmail(identifier);
  const account = siteData.accounts.find(
    (a) => a.email.toLowerCase() === id || (a.username && a.username === id)
  );
  if (!account) return null;

  if (account.passwordHash) {
    return (await hashPassword(password, account.salt)) === account.passwordHash ? account : null;
  }
  return account.password === password ? account : null; // fixed demo accounts
}

// ---- Sign up ----
async function createAccount({ role, name, email, password, phone, details }) {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const passwordHash = await hashPassword(password, salt);

  // Read again right before writing, in case another tab added an account.
  let saved;
  try {
    saved = readSavedAccounts();
  } catch (err) {
    throw new Error("Saved accounts cannot be read, so nothing was changed. Check browser storage.");
  }
  saved.forEach(addToSiteData);

  const cleanEmail = normalizeEmail(email);
  if (siteData.accounts.some((a) => a.email.toLowerCase() === cleanEmail)) {
    throw new Error("An account with this email already exists. Please sign in.");
  }

  const account = {
    id: Math.max(...siteData.accounts.map((a) => a.id)) + 1,
    role,
    name: name.trim(),
    email: cleanEmail,
    phone: phone.trim(),
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  if (role === "patient") {
    const numbers = siteData.patients.map((p) => Number(p.id.slice(3)));
    account.patientCode = `SH-${String(Math.max(...numbers) + 1).padStart(5, "0")}`;
    account.birthDate = details.birthDate;
    account.health = details.health;
  } else {
    account.specialty = details.specialty;
    account.license = details.license.trim();
  }

  try {
    localStorage.setItem(USERS_KEY, JSON.stringify([...saved, account]));
  } catch (err) {
    throw new Error("Your browser blocked storage, so the account was not saved.");
  }
  addToSiteData(account);
  return account;
}

function saveSession(account) {
  try {
    localStorage.setItem(SESSION_KEY, String(account.id));
    sessionStorage.setItem(SESSION_KEY, String(account.id));
    return true;
  } catch (err) {
    try {
      sessionStorage.setItem(SESSION_KEY, String(account.id));
      return true;
    } catch (sessionErr) {
      return false;
    }
  }
}

function getCurrentUser() {
  try {
    const id = Number(localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY));
    return siteData.accounts.find((account) => account.id === id) || null;
  } catch (err) {
    return null;
  }
}

function signOut() {
  try { localStorage.removeItem(SESSION_KEY); } catch (err) { /* ignore */ }
  try { sessionStorage.removeItem(SESSION_KEY); } catch (err) { /* ignore */ }
}
// Resolve the patient associated with the signed-in session. The demo patient
// remains the fallback only when no patient session exists.
function getCurrentPatient() {
  const user = getCurrentUser();
  if (user?.role === "patient" && user.patientCode) return user;
  const code = siteData.currentPatientId;
  return siteData.accounts.find((a) => a.role === "patient" && a.patientCode === code) || null;
}

function getCurrentPatientCode() {
  return getCurrentPatient()?.patientCode || siteData.currentPatientId;
}

// ---- Page protection ----
function guardPage() {
  const page = location.pathname.split("/").pop().toLowerCase();
  const needed = PAGE_ROLE[page];
  if (!needed) return;
  const user = getCurrentUser();
  if (!user) location.replace("login.html");
  else if (user.role !== needed) location.replace(HOME_PAGE[user.role]);
}

guardPage();
// Check again when a page is restored with the Back button.
window.addEventListener("pageshow", (e) => { if (e.persisted) guardPage(); });

// Pages that read these two values now follow the signed-in user.
(() => {
  const user = getCurrentUser();
  if (user?.role === "patient") siteData.currentPatientId = user.patientCode;
  if (user?.role === "doctor") siteData.currentDoctor = user.name;
})();

// ---- "Sign out" link, added to every sidebar ----
document.addEventListener("DOMContentLoaded", () => {
  const footer = document.querySelector(".sidebar__footer");
  if (!footer || !getCurrentUser()) return;
  const link = document.createElement("a");
  link.href = "login.html";
  link.className = "sidebar__link";
  link.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H5v16h4M15 8l4 4-4 4M19 12H9"/></svg><span>Sign out</span>';
  link.addEventListener("click", signOut);
  footer.insertBefore(link, footer.querySelector(".sidebar__brand"));
});

