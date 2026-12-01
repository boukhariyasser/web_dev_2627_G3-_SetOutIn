"use strict";

// DEMO ONLY: real apps store hashed passwords on a server, never in frontend JS.
// Returns the first account whose email (or user name) AND password match, or undefined.
function findAccount(identifier, password) {
  const id = identifier.trim().toLowerCase();
  return siteData.accounts.find(
    (account) =>
      (account.email.toLowerCase() === id || account.username === id) &&
      account.password === password
  );
}

// Remember who is logged in (only the id, never the password).
function saveSession(account) {
  try {
    sessionStorage.setItem("shifaaUserId", String(account.id));
  } catch (err) {
    /* storage can be blocked: the pages still work with defaults */
  }
}

function getCurrentUser() {
  try {
    const id = Number(sessionStorage.getItem("shifaaUserId"));
    return findById(siteData.accounts, id) || null;
  } catch (err) {
    return null;
  }
}

// Resolve the patient associated with the signed-in session. The demo patient
// remains the fallback only when no patient session exists (e.g. direct preview).
function getCurrentPatient() {
  const user = getCurrentUser();
  if (user?.role === "patient" && user.patientCode) return user;
  const code = siteData.currentPatientId;
  return siteData.accounts.find((account) => account.role === "patient" && account.patientCode === code) || null;
}

function getCurrentPatientCode() {
  return getCurrentPatient()?.patientCode || siteData.currentPatientId;
}
