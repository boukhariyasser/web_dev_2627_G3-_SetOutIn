"use strict";

// Returns the account with this user name and password, or undefined (Lab 6, Task 3)
function findAccount(username, password) {
  return siteData.accounts.find(
    (account) => account.username === username && account.password === password
  );
}
