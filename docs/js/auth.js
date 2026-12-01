"use strict";

// Returns the first account with this user name AND this password, or undefined.
function findAccount(identifier, password) {
  const id = identifier.trim().toLowerCase();
  return siteData.accounts.find(
    (a) => (a.email.toLowerCase() === id || a.username === id) && a.password === password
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
