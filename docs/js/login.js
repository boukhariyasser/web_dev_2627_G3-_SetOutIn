"use strict";

// Login page: switches between sign in / sign up and doctor / patient.
// Needs data.js and auth.js to be loaded first.

const form = document.querySelector("#auth-form");
const roleButtons = document.querySelectorAll(".role-option");
const modeToggle = document.querySelector("#mode-toggle");
const message = document.querySelector("#form-message");
const submitButton = document.querySelector(".submit-button");
const passwordInput = document.querySelector("#password");
const showButton = document.querySelector(".show-password");

let role = "doctor";
let mode = "signin"; // "signin" | "signup"

const value = (selector) => document.querySelector(selector).value;

function render() {
  const signup = mode === "signup";

  roleButtons.forEach((button) => {
    const selected = button.dataset.role === role;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  document.querySelectorAll(".signup-only").forEach((node) => { node.hidden = !signup; });
  document.querySelector(".doctor-fields").hidden = !(signup && role === "doctor");
  document.querySelector(".patient-fields").hidden = !(signup && role === "patient");
  document.querySelector("#forgot-link").hidden = signup;

  document.querySelector("#form-title").textContent = signup ? "Create your account" : "Sign in to your account";
  document.querySelector("#form-description").textContent = signup
    ? "Choose your account type and fill in your details."
    : "Choose how you use SHIFAA to continue.";
  document.querySelector(".role-label").textContent = signup ? "I’m signing up as" : "I’m signing in as";
  document.querySelector("#submit-label").textContent = signup ? "Create account" : "Sign in";
  document.querySelector("#switch-prompt").textContent = signup ? "Already have an account?" : "New to SHIFAA?";
  modeToggle.textContent = signup ? "Sign in" : "Create an account";
  passwordInput.autocomplete = signup ? "new-password" : "current-password";
  passwordInput.placeholder = signup ? "At least 8 characters" : "Enter your password";
}

// Returns an error text, or "" when the form is valid.
function validate() {
  const email = value("#email").trim();
  if (mode === "signup" && !value("#full-name").trim()) return "Please enter your full name.";
  if (!email) return "Please enter your email address.";
  if (!passwordInput.value) return "Please enter your password.";
  if (mode === "signin") return "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email address.";
  if (role === "doctor" && !value("#specialty")) return "Please select your specialty.";
  if (role === "doctor" && !value("#license").trim()) return "Please enter your registration number.";
  if (passwordInput.value.length < 8) return "Use at least 8 characters for your password.";
  if (!document.querySelector("#privacy-check").checked) return "Please tick the demo notice to continue.";
  return "";
}

function enter(account) {
  if (!saveSession(account)) {
    message.textContent = "Your browser blocked storage, so you cannot stay signed in.";
    return;
  }
  location.href = HOME_PAGE[account.role];
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const error = validate();
  message.textContent = error;
  if (error) return;

  submitButton.disabled = true; // no double sign-up from a double click
  try {
    if (mode === "signin") {
      const account = await findAccount(value("#email"), passwordInput.value);
      if (!account) message.textContent = "Incorrect email or password.";
      else if (account.role !== role) message.textContent = `This is a ${account.role} account. Select “${account.role}” above.`;
      else enter(account);
    } else {
      const account = await createAccount({
        role,
        name: value("#full-name"),
        email: value("#email"),
        password: passwordInput.value,
        phone: value("#phone"),
        details: role === "doctor"
          ? { specialty: value("#specialty"), license: value("#license") }
          : {
              birthDate: value("#birth-date"),
              health: {
                bloodType: value("#blood-type"),
                conditions: value("#conditions").trim(),
                allergies: value("#allergies").trim(),
                medications: value("#medications").trim(),
              },
            },
      });
      enter(account);
    }
  } catch (err) {
    message.textContent = err.message;
  } finally {
    submitButton.disabled = false;
  }
});

// The email field also accepts the demo usernames when signing in.
roleButtons.forEach((button) => button.addEventListener("click", () => {
  role = button.dataset.role;
  message.textContent = "";
  render();
}));

modeToggle.addEventListener("click", () => {
  mode = mode === "signin" ? "signup" : "signin";
  message.textContent = "";
  passwordInput.value = "";
  render();
  const card = document.querySelector(".auth-card");
  card.classList.remove("is-switching");
  void card.offsetWidth;
  card.classList.add("is-switching");
});

showButton.addEventListener("click", () => {
  const show = passwordInput.type === "password";
  passwordInput.type = show ? "text" : "password";
  showButton.textContent = show ? "Hide" : "Show";
  showButton.setAttribute("aria-label", show ? "Hide password" : "Show password");
});

document.querySelector("#forgot-link").addEventListener("click", (event) => {
  event.preventDefault();
  message.textContent = "Password reset is not available in this frontend demo.";
});

