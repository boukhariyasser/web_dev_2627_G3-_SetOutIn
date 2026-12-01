"use strict";

const form = document.querySelector("#auth-form");
const roleButtons = [...document.querySelectorAll(".role-option")];
const signupFields = [...document.querySelectorAll(".signup-only")];
const doctorFields = document.querySelector(".doctor-fields");
const patientFields = document.querySelector(".patient-fields");
const title = document.querySelector("#form-title");
const description = document.querySelector("#form-description");
const submitLabel = document.querySelector("#submit-label");
const modeToggle = document.querySelector("#mode-toggle");
const switchPrompt = document.querySelector("#switch-prompt");
const message = document.querySelector("#form-message");
const password = document.querySelector("#password");
const roleName = () => document.querySelector(".role-option.is-selected").dataset.role;
let isSignup = false;

function updateFields() {
  const role = roleName();
  doctorFields.hidden = !isSignup || role !== "doctor";
  patientFields.hidden = !isSignup || role !== "patient";
  signupFields.forEach((field) => { field.hidden = !isSignup; });
  document.querySelector("#full-name").required = isSignup;
  document.querySelector("#specialty").required = isSignup && role === "doctor";
  document.querySelector("#license").required = isSignup && role === "doctor";
  document.querySelector("#privacy-check").required = isSignup;
  password.autocomplete = isSignup ? "new-password" : "current-password";
  password.minLength = isSignup ? 8 : 1;
  document.querySelector("#forgot-link").hidden = isSignup;
  title.textContent = isSignup ? `Create your ${role} account` : "Sign in to your account";
  description.textContent = isSignup
    ? (role === "patient" ? "Create your account and add health details only if you choose." : "Set up your care team workspace account.")
    : "Choose how you use SHIFAA to continue.";
  submitLabel.textContent = isSignup ? "Create account" : "Sign in";
  switchPrompt.textContent = isSignup ? "Already have an account?" : "New to SHIFAA?";
  modeToggle.textContent = isSignup ? "Sign in" : "Create an account";
  message.textContent = "";
  message.classList.remove("is-error");
}

roleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    roleButtons.forEach((option) => {
      const selected = option === button;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
    if (button.dataset.role === "doctor") {
      patientFields.querySelectorAll("input, textarea, select").forEach((field) => { field.value = ""; });
      patientFields.querySelector("details").open = false;
    }
    updateFields();
  });
});

modeToggle.addEventListener("click", () => {
  isSignup = !isSignup;
  updateFields();
  title.focus?.();
});

document.querySelector(".show-password").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const show = password.type === "password";
  password.type = show ? "text" : "password";
  button.textContent = show ? "Hide" : "Show";
  button.setAttribute("aria-label", show ? "Hide password" : "Show password");
});

document.querySelector("#forgot-link").addEventListener("click", (event) => {
  event.preventDefault();
  message.textContent = "Password reset will be available when authentication is connected.";
  message.classList.remove("is-error");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = "";
  if (!form.reportValidity()) return;

  if (!isSignup) {
    const account = findAccount(document.querySelector("#email").value, password.value);
    if (!account) {
      message.textContent = "Incorrect email or password.";
      message.classList.add("is-error");
      return;
    }
    if (account.role !== roleName()) {
      message.textContent = `This is a ${account.role} account. Select "${account.role}" above.`;
      message.classList.add("is-error");
      return;
    }
    saveSession(account);
    location.href = account.role === "doctor" ? "doctor.html" : "patient.html";
    return;
  }

  message.textContent = "Demo only: your details were not saved.";
});

updateFields();
