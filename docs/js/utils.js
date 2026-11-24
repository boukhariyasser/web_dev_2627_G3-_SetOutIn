"use strict";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Referral status -> label + CSS class (the CSS decides the look)
const STATUS = {
  waiting:   { label: "Awaiting response", className: "status--waiting" },
  accepted:  { label: "Accepted",          className: "status--accepted" },
  progress:  { label: "In progress",       className: "status--progress" },
  completed: { label: "Completed",         className: "status--completed" },
};

// Create an element with an optional class and an optional text (textContent = safe)
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function findById(list, id) {
  return list.find((item) => item.id === id);
}

// "2026-10-22" -> { day: "22", month: "Oct" }
function dateParts(iso) {
  const [, month, day] = iso.split("-").map(Number);
  return { day: String(day).padStart(2, "0"), month: MONTHS[month - 1] };
}

function formatShortDate(iso) {
  const { day, month } = dateParts(iso);
  return `${day} ${month}`;
}

// Show the logged-in user's name in the top bar
function showUserName(user) {
  const label = document.querySelector(".account span");
  if (label && user) label.textContent = user.name;
}
