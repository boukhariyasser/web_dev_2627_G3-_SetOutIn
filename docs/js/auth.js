"use strict";

// Returns the first account with this user name AND this password, or undefined.
function findAccount(username, password) {
  return siteData.accounts.find(
    (account) => account.username === username && account.password === password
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
    const session = JSON.parse(localStorage.getItem("shifaaSession") || "null");
    if (session && Number.isInteger(Number(session.accountId))) {
      return findById(siteData.accounts, Number(session.accountId)) || null;
    }
    const id = Number(sessionStorage.getItem("shifaaUserId"));
    return findById(siteData.accounts, id) || null;
  } catch (err) {
    return null;
  }
}
