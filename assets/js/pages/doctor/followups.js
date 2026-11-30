"use strict";

/* Doctor follow-ups use the shared Shifaa patient records and follow-up tasks. */

const FU_STATUS = {
  pending:   { label: "Pending",   className: "status--waiting" },
  confirmed: { label: "Confirmed", className: "status--accepted" },
  completed: { label: "Completed", className: "status--completed" },
};
const FU_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const fuState = { query: "", status: "all" };
const FOLLOW_UP_STORAGE_KEY = "shifaaFollowUpTasks";
function persistFollowUps() {
  try { localStorage.setItem(FOLLOW_UP_STORAGE_KEY, JSON.stringify(siteData.followUpTasks)); }
  catch (error) { /* The current page remains usable without browser storage. */ }
}

/* ---------- helpers ---------- */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === false || value == null) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children);
  return node;
}
const pad = (n, size = 2) => String(n).padStart(size, "0");
const normalize = (t) => t.toLowerCase().trim();
const patientFor = (task) => siteData.patients.find((patient) => patient.id === task.patientId);
const patientName = (task) => patientFor(task)?.name || "Unknown patient";
const patientCode = (task) => task.patientId;
const initialsOf = (name) =>
  name.trim().split(/\s+/).slice(0, 2).map((p) => p[0].toUpperCase()).join("");

function formatDate(date) {              // "2026-11-10" -> "10 Nov 2026"
  const [y, m, d] = date.split("-").map(Number);
  return `${d} ${FU_MONTHS[m - 1]} ${y}`;
}
function formatTime(time) {              // "14:15" -> "02:15 PM"
  const [h, m] = time.split(":").map(Number);
  return `${pad(h % 12 || 12)}:${pad(m)} ${h >= 12 ? "PM" : "AM"}`;
}

/* ---------- build elements (createElement) ---------- */
function buildStatusBadge(statusKey) {
  const { label, className } = FU_STATUS[statusKey];
  const badge = el("span", { class: "status" });
  badge.classList.add(className);
  badge.append(el("span", { class: "status__dot" }), label);
  return badge;
}

function buildRow(f) {
  const row = el("tr");
  row.dataset.id = f.id;
  row.append(
    el("td", { class: "patient-name" },
      el("span", { class: "patient-cell" },
        el("span", { class: "visit__avatar", "aria-hidden": "true", text: initialsOf(patientName(f)) }),
        el("span", { class: "patient-cell__info" },
          el("strong", { text: patientName(f) }),
          el("small", { text: `Patient ${patientCode(f)}` })))),
    el("td", {},
      el("time", { datetime: `${f.date}T${f.time}`, class: "followups-table__date" },
        el("strong", { text: formatDate(f.date) }),
        el("small", { text: formatTime(f.time) }))),
    el("td", { text: f.reason }),
    el("td", {}, buildStatusBadge(f.status)),
    el("td", {},
      el("a", { href: "#follow-up-list", class: "panel__link" },
        "View details ", el("span", { text: "\u2192" })))
  );
  return row;
}

/* ---------- filtering + computed values ---------- */
function matches(f) {
  const okStatus = fuState.status === "all" || f.status === fuState.status;
  const q = normalize(fuState.query);
  const text = normalize(`${patientName(f)} ${f.reason} patient ${patientCode(f)}`);
  return okStatus && (!q || text.includes(q));
}

function updateSummary() {              // totals, independent of the filters
  const list = siteData.followUpTasks;
  const count = (key) => list.filter((f) => f.status === key).length;
  const values = [count("pending"), count("confirmed"), count("completed"), list.length];
  document.querySelectorAll(".metrics--four .metric-card__value")
    .forEach((node, i) => { node.textContent = values[i]; });
}

function render() {
  const tbody = document.querySelector(".followups-table tbody");
  const visible = [...siteData.followUpTasks]
    .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))
    .filter(matches);

  if (visible.length === 0) {
    const empty = el("tr", { class: "followups-empty" },
      el("td", { colspan: "5", text: "No follow-ups match your search." }));
    tbody.replaceChildren(empty);
  } else {
    tbody.replaceChildren(...visible.map(buildRow));
  }
  document.querySelector(".followups-panel__count").textContent =
    `${visible.length} ${visible.length === 1 ? "record" : "records"}`;
  updateSummary();
}

/* ---------- dialog styles (injected, so styles.css stays unchanged) ---------- */
document.head.append(el("style", { text: `
  .followups-empty td { padding: 32px 16px; text-align: center; color: #6b7a90; }
  .fu-dialog { width: min(440px, calc(100vw - 32px)); padding: 0; border: 1px solid var(--color-border, #e3e8ef);
    border-radius: 12px; background: var(--color-surface, #fff); color: var(--color-text, #1c2a3e);
    box-shadow: 0 20px 50px rgba(20,35,60,.22); }
  .fu-dialog::backdrop { background: rgba(20,35,60,.4); }
  .fu-dialog__body { display: flex; flex-direction: column; gap: 16px; padding: 24px; }
  .fu-dialog h2 { margin: 0; font-size: 18px; }
  .fu-dialog__person { display: flex; align-items: center; gap: 16px; }
  .fu-dialog__person small { display: block; color: #6b7a90; }
  .fu-dialog dl { display: grid; grid-template-columns: 110px 1fr; gap: 8px 16px; margin: 0; font-size: 14px; }
  .fu-dialog dt { color: #6b7a90; } .fu-dialog dd { margin: 0; }
  .fu-dialog__actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
  .fu-dialog__actions .button { width: auto; }
  .fu-field { display: flex; flex-direction: column; gap: 6px; font-size: 14px; }
  .fu-field span { color: #6b7a90; }
  .fu-field input, .fu-field select { height: 38px; padding: 0 12px; border: 1px solid var(--color-border, #e3e8ef);
    border-radius: 8px; background: var(--color-surface, #fff); color: inherit; font: inherit; }
  .fu-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .fu-error { margin: 0; color: #c0392b; font-size: 14px; }
` }));

function createDialog(labelId) {
  const dialog = el("dialog", { class: "fu-dialog", "aria-labelledby": labelId });
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  document.body.append(dialog);
  return dialog;
}

/* ---------- details dialog ---------- */
const detailsDialog = createDialog("fu-details-title");

function openDetails(f) {
  const close = el("button", { type: "button", class: "button button--secondary", text: "Close" });
  close.addEventListener("click", () => detailsDialog.close());

  const actions = Object.keys(FU_STATUS).filter((k) => k !== f.status).map((key) => {
    const btn = el("button", { type: "button", class: "button button--primary",
      text: `Mark as ${FU_STATUS[key].label.toLowerCase()}` });
    btn.addEventListener("click", () => {
      f.status = key;
      persistFollowUps();
      render();                    // ...then render again
      detailsDialog.close();
    });
    return btn;
  });

  detailsDialog.replaceChildren(
    el("div", { class: "fu-dialog__body" },
      el("h2", { id: "fu-details-title", text: "Follow-up details" }),
      el("div", { class: "fu-dialog__person" },
        el("span", { class: "visit__avatar", "aria-hidden": "true", text: initialsOf(patientName(f)) }),
        el("div", {}, el("strong", { text: patientName(f) }), el("small", { text: `Patient ${patientCode(f)}` }))),
      el("dl", {},
        el("dt", { text: "Date" }),   el("dd", { text: formatDate(f.date) }),
        el("dt", { text: "Time" }),   el("dd", { text: formatTime(f.time) }),
        el("dt", { text: "Reason" }), el("dd", { text: f.reason }),
        el("dt", { text: "Status" }), el("dd", {}, buildStatusBadge(f.status))),
      el("div", { class: "fu-dialog__actions" }, close, ...actions)));
  detailsDialog.showModal();
}

document.querySelector(".followups-table tbody").addEventListener("click", (e) => {
  const link = e.target.closest(".panel__link");
  if (!link) return;
  e.preventDefault();
  const id = Number(link.closest("tr").dataset.id);
  const f = siteData.followUpTasks.find((item) => item.id === id);
  if (f) openDetails(f);
});

/* ---------- new follow-up dialog ---------- */
const newDialog = createDialog("fu-new-title");

function field(label, name, type, extra = {}) {
  return el("label", { class: "fu-field" }, el("span", { text: label }),
    el("input", { name, type, required: true, ...extra }));
}
function patientField() {
  const select = el("select", { name: "patientId", required: true });
  select.append(el("option", { value: "", text: "Choose a patient" }));
  siteData.patients.forEach((patient) => select.append(
    el("option", { value: patient.id, text: `${patient.name} · ${patient.id}` })
  ));
  return el("label", { class: "fu-field" }, el("span", { text: "Patient" }), select);
}

const newError = el("p", { class: "fu-error", role: "alert" });
const cancelBtn = el("button", { type: "button", class: "button button--secondary", text: "Cancel" });
const newForm = el("form", { class: "fu-dialog__body", novalidate: true },
  el("h2", { id: "fu-new-title", text: "New follow-up" }),
  patientField(),
  el("div", { class: "fu-field-row" }, field("Date", "date", "date"), field("Time", "time", "time")),
  field("Reason", "reason", "text", { autocomplete: "off", maxlength: "80" }),
  newError,
  el("div", { class: "fu-dialog__actions" }, cancelBtn,
    el("button", { type: "submit", class: "button button--primary", text: "Add follow-up" })));
newDialog.append(newForm);

cancelBtn.addEventListener("click", () => newDialog.close());
document.querySelector(".page-heading .button--primary").addEventListener("click", () => {
  newForm.reset();
  newError.textContent = "";
  newDialog.showModal();
});

newForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(newForm);
  const patientId = String(data.get("patientId"));
  const patient = siteData.patients.find((record) => record.id === patientId);
  const reason = String(data.get("reason")).trim();
  const date = String(data.get("date"));
  const time = String(data.get("time"));

  // Rule 1: all fields required
  if (!patient || !reason || !date || !time) {
    newError.textContent = "Please fill in all the fields.";
    return;
  }
  // Rule 2: one follow-up per time slot
  if (siteData.followUpTasks.some((f) => f.date === date && f.time === time)) {
    newError.textContent = "This time slot is already taken. Choose another time.";
    return;
  }

  siteData.followUpTasks.push({
    id: Math.max(0, ...siteData.followUpTasks.map((f) => f.id)) + 1,
    patientId, date, time, reason,
    status: "pending",
  });
  persistFollowUps();
  render();
  newDialog.close();
});

/* ---------- search + filter events ---------- */
const pageSearch = document.querySelector("#followup-search");
const headerSearch = document.querySelector("#patient-search");

function bindSearch(input, mirror) {
  input.closest("form").addEventListener("submit", (e) => e.preventDefault());
  input.addEventListener("input", () => {
    fuState.query = input.value;
    mirror.value = input.value;
    render();
  });
}
bindSearch(pageSearch, headerSearch);
bindSearch(headerSearch, pageSearch);

const chips = document.querySelectorAll(".followups-toolbar__filters .notifications-panel__filter");
chips.forEach((chip) => {
  chip.dataset.status = normalize(chip.textContent);
  chip.addEventListener("click", () => {
    fuState.status = chip.dataset.status;
    chips.forEach((c) => {
      const active = c === chip;
      c.classList.toggle("notifications-panel__filter--active", active);
      c.setAttribute("aria-pressed", String(active));
    });
    render();
  });
});

document.querySelector(".followups-panel__count").setAttribute("aria-live", "polite");
render();
