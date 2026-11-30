"use strict";

// Used by notif.html (doctor) AND notifpat.html (patient).
// The patient page has <body class="page-post">.
const audience = document.body.classList.contains("page-post") ? "patient" : "doctor";

const list = document.querySelector(".notifications-list");
const filterButtons = document.querySelectorAll(".notifications-panel__filter"); // [0] All, [1] Unread
const markReadButton = document.querySelector(".notifications-panel__mark-read");
const searchForm = document.querySelector(".search"); // only on the doctor page
const searchInput = document.querySelector("#patient-search");

const user = getCurrentUser();
if (user && user.role === audience) showUserName(user);

let filter = "all"; // "all" | "unread"
let query = "";
const EVENT_KEY = "shifaaNotifications";
function getEventNotifications() {
  try {
    const saved = JSON.parse(localStorage.getItem(EVENT_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) { return []; }
}
function saveEventNotifications(items) {
  try { localStorage.setItem(EVENT_KEY, JSON.stringify(items)); } catch (error) {}
}
function allNotifications() {
  return siteData.notifications.concat(getEventNotifications());
}

// Static, trusted SVG shapes (not user data), so innerHTML is safe here.
const ICONS = {
  referral:  '<path d="M14 5h5v5"/><path d="m19 5-9 9"/><path d="M19 13v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  visit:     '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/><path d="m8 15 2 2 4-4"/>',
  encounter: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/><path d="M12 13v3l2 1"/><circle cx="12" cy="15" r="4"/>',
  clock:     '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  document:  '<path d="M6 3h9l5 5v13H6z"/><path d="M15 3v5h5M9 13h8M9 17h8"/>',
};

function createNotification(n) {
  const li = el("li", "notification");
  li.dataset.id = n.id;
  li.classList.toggle("is-unread", !n.read); // state = a class, the CSS decides the look

  const article = el("article", "notification__content");

  const icon = el("span", "notification__icon");
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[n.icon] || ICONS.clock}</svg>`;

  const body = el("div", "notification__body");
  body.append(
    el("h3", "notification__title", n.title),
    el("p", "notification__description", n.text),
    el("time", "notification__time", n.time)
  );

  article.append(icon, body);
  li.append(article);
  return li;
}

function visibleNotifications() {
  const q = query.toLowerCase();
  return allNotifications().filter((n) =>
    n.audience === audience &&
    (audience !== "patient" || !n.patientName || !user || n.patientName === user.name) &&
    (filter === "all" || !n.read) &&
    (!q || n.title.toLowerCase().includes(q) || n.text.toLowerCase().includes(q))
  ).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}

function render() {
  const items = visibleNotifications();
  const empty = el("li", "notifications-empty", filter === "unread" ? "You are all caught up." : "No notifications.");
  if (items.length === 0) {
    let message = "No notifications.";
    if (query) message = "No notification matches your search.";
    else if (filter === "unread") message = "You are all caught up.";

    list.replaceChildren(el("li", "notifications-empty", message));
    return;
}
  list.replaceChildren(...items.map(createNotification));
}

function setFilter(newFilter) {
  filter = newFilter;
  filterButtons.forEach((button, i) => {
    const isActive = (i === 0) === (filter === "all");
    button.classList.toggle("notifications-panel__filter--active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  render();
}

// ---- Events ----
filterButtons[0].addEventListener("click", () => setFilter("all"));
filterButtons[1].addEventListener("click", () => setFilter("unread"));

markReadButton.addEventListener("click", () => {
  siteData.notifications.forEach((n) => {
    if (n.audience === audience) n.read = true;
  });
  const events = getEventNotifications();
  events.forEach((n) => {
    if (n.audience === audience && (audience !== "patient" || !n.patientName || !user || n.patientName === user.name)) n.read = true;
  });
  saveEventNotifications(events);
  render();                                      // 2. show it again
});

// One listener on the list: click a notification to mark it as read
list.addEventListener("click", (e) => {
  const li = e.target.closest(".notification");
  if (!li) return;
  const n = allNotifications().find((item) => String(item.id) === String(li.dataset.id));
  if (n && !n.read) {
    n.read = true;
    if (n.eventNotification) {
      const events = getEventNotifications();
      const saved = events.find((item) => String(item.id) === String(n.id));
      if (saved) saved.read = true;
      saveEventNotifications(events);
    }
    render();
  }
});

if (searchForm && searchInput) {
  searchForm.addEventListener("submit", (e) => e.preventDefault());
  searchInput.addEventListener("input", () => {
    query = searchInput.value.trim();
    render();
  });
}

render();
