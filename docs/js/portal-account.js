"use strict";

(() => {
  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  if (!user || user.role !== "doctor") return;

  document.querySelectorAll(".account span").forEach((label) => {
    label.textContent = user.name;
  });

  const patientsAccount = document.querySelector("#accountButton");
  if (patientsAccount) {
    const label = [...patientsAccount.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
    if (label) label.textContent = user.name + " ";
  }

  const referralSender = document.querySelector("#dialogSender");
  if (referralSender) referralSender.textContent = user.name;
})();
