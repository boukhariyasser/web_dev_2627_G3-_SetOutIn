"use strict";
/* Simulation only: a real site checks passwords on the server. */
function findAccount(username, password) {
  return siteData.accounts.find(function (a) {
    return a.username === username && a.password === password;
  });
}
