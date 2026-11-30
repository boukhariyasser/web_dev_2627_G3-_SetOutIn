"use strict";


function findAccount(username, password) {
  return siteData.accounts.find(function (account) {
    return account.username === username && account.password === password;
  });
}



function simulateLogin(username, password) {
  const account = findAccount(username, password);

  if (!account) {
    return { success: false, message: "Invalid username or password." };
  }

  return {
    success: true,
    name: account.name,
    role: account.role,
    accountId: account.id
  };
}


function clearShifaaSession(){localStorage.removeItem("shifaaSession");}
document.addEventListener("click",function(event){const signOut=event.target.closest("[data-shifaa-logout]");if(signOut){clearShifaaSession();}});
