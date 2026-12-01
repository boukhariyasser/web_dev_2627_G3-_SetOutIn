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
const email = document.querySelector("#email");
const roleName = () => document.querySelector(".role-option.is-selected").dataset.role;
let isSignup = false;

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("is-error", isError);
}

function updateFields() {
  const role = roleName();
  signupFields.forEach((field) => { field.hidden = !isSignup; });
  // Apply role-specific visibility after the generic signup toggle.
  doctorFields.hidden = !(isSignup && role === "doctor");
  patientFields.hidden = !(isSignup && role === "patient");
  document.querySelector("#full-name").required = isSignup;
  document.querySelector("#specialty").required = isSignup && role === "doctor";
  document.querySelector("#license").required = isSignup && role === "doctor";
  document.querySelector("#privacy-check").required = isSignup;
  password.autocomplete = isSignup ? "new-password" : "current-password";
  password.minLength = isSignup ? 8 : 1;
  document.querySelector("#forgot-link").hidden = isSignup;
  title.textContent = isSignup ? "Create your " + role + " account" : "Sign in to your account";
  description.textContent = isSignup
    ? (role === "patient"
        ? "Create a local demo account. Optional health details are not saved."
        : "Set up a local demo account for the care team workspace.")
    : "Choose how you use SHIFAA to continue.";
  submitLabel.textContent = isSignup ? "Create account" : "Sign in";
  switchPrompt.textContent = isSignup ? "Already have an account?" : "New to SHIFAA?";
  modeToggle.textContent = isSignup ? "Sign in" : "Create an account";
  showMessage("");
}

function bytesToHex(bytes) {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  return new Uint8Array(hex.match(/.{2}/g).map((byte) => Number.parseInt(byte, 16)));
}

async function hashPassword(value, salt) {
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(value),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" },
    material,
    256
  );
  return bytesToHex(new Uint8Array(bits));
}

async function verifyPassword(account, value) {
  if (account.password) return account.password === value;
  if (!account.passwordHash || !account.passwordSalt) return false;
  return (await hashPassword(value, hexToBytes(account.passwordSalt))) === account.passwordHash;
}

function goToPortal(account) {
  saveSession(account);
  window.location.href = account.role === "doctor" ? "doctor.html" : "patient.html";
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
    } else {
      doctorFields.querySelectorAll("input, select").forEach((field) => { field.value = ""; });
    }
    updateFields();
  });
});

modeToggle.addEventListener("click", () => {
  isSignup = !isSignup;
  updateFields();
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
  showMessage("Password reset will be available when authentication is connected.");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  showMessage("");
  if (!form.reportValidity()) return;

  const identifier = email.value.trim().toLowerCase();
  const enteredPassword = password.value;

  if (!isSignup) {
    const account = getAllAccounts().find((item) =>
      (item.email.toLowerCase() === identifier ||
        item.username.toLowerCase() === identifier) &&
      item.role === roleName()
    );
    if (!account || !(await verifyPassword(account, enteredPassword))) {
      showMessage("Email or password is incorrect for the selected account type.", true);
      return;
    }
    goToPortal(account);
    return;
  }

  const accounts = getAllAccounts();
  if (accounts.some((account) => account.email.toLowerCase() === identifier)) {
    showMessage("An account with this email already exists. Sign in instead.", true);
    return;
  }

  if (!window.isSecureContext || !crypto.subtle) {
    showMessage("Account creation requires a secure local site (HTTPS or localhost).", true);
    return;
  }

  try {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const role = roleName();
    const fullName = document.querySelector("#full-name").value.trim();
    const account = {
      id: Math.max(0, ...accounts.map((item) => Number(item.id) || 0)) + 1,
      name: fullName,
      email: identifier,
      username: identifier,
      role,
      phone: document.querySelector("#phone").value.trim(),
      passwordSalt: bytesToHex(salt),
      passwordHash: await hashPassword(enteredPassword, salt),
    };

    if (role === "doctor") {
      account.specialty = document.querySelector("#specialty").value;
      account.license = document.querySelector("#license").value.trim();
    }

    const registeredAccounts = JSON.parse(
      localStorage.getItem(REGISTERED_ACCOUNTS_KEY) || "[]"
    );
    registeredAccounts.push(account);
    localStorage.setItem(REGISTERED_ACCOUNTS_KEY, JSON.stringify(registeredAccounts));
    showMessage("Your demo account is ready. Opening your portal…");
    goToPortal(account);
  } catch (err) {
    showMessage("This browser could not save the demo account. Check local storage permissions and try again.", true);
  }
});

updateFields();



