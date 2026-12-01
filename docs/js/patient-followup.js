"use strict";

const taskList = document.querySelector("#patient-followup-list");
const patientName = document.querySelector("#patient-name");
const patientCodeLabel = document.querySelector("#patient-code");
const headerPatientName = document.querySelector("#header-patient-name");
const appData = typeof siteData !== "undefined" ? siteData : null;

const signedInUser = typeof getCurrentUser === "function" ? getCurrentUser() : null;
const fallbackPatientCode = appData?.currentPatientId || "SH-00124";
const patientCode = signedInUser?.role === "patient" && signedInUser.patientCode
  ? signedInUser.patientCode
  : fallbackPatientCode;
const patientRecord = appData?.patients?.find((patient) => patient.id === patientCode);
const displayName = patientRecord?.name || signedInUser?.name || "Ahmed Benali";

if (patientName) patientName.textContent = displayName;
if (headerPatientName) headerPatientName.textContent = displayName;
if (patientCodeLabel) patientCodeLabel.textContent = patientCode;

const tasks = [
  {
    id: "referral-update",
    title: "Review referral update",
    description: "Review the latest status shared by the receiving clinic.",
    initialStatus: "Pending",
    action: "navigate",
    href: "patient-referrals.html",
    actionLabel: "Open referral updates",
  },
  {
    id: "care-instructions",
    title: "Review care instructions",
    description: "Read the care advice shared by your healthcare provider and note any questions.",
    initialStatus: "Pending",
    action: "complete",
  },
  {
    id: "new-report",
    title: "Check new report",
    description: "A new report is available in your documents.",
    initialStatus: "Completed",
    action: "navigate",
    href: "my-documents.html",
    actionLabel: "Open your documents",
  },
];

const storageKey = "shifaaPatientFollowup:" + patientCode;
const statuses = loadStatuses();

function loadStatuses() {
  const defaults = Object.fromEntries(tasks.map((task) => [task.id, task.initialStatus]));
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === "object" && !Array.isArray(saved)) {
      tasks.forEach((task) => {
        if (saved[task.id] === "Pending" || saved[task.id] === "Completed") {
          defaults[task.id] = saved[task.id];
        }
      });
    }
  } catch {
    // Keep the default demonstration statuses if browser storage is unavailable.
  }
  return defaults;
}

function saveStatuses() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(statuses));
  } catch {
    // Status updates still work for the current page view if storage is blocked.
  }
}

function createAction(task) {
  if (task.action === "navigate") {
    const link = document.createElement("a");
    link.className = "patient-followup-action";
    link.href = task.href;
    link.textContent = task.actionLabel + " →";
    return link;
  }

  const button = document.createElement("button");
  button.className = "patient-followup-action";
  button.type = "button";
  button.dataset.taskId = task.id;
  const complete = statuses[task.id] === "Completed";
  button.setAttribute("aria-pressed", String(complete));
  button.textContent = complete ? "Mark as pending" : "Mark complete";
  return button;
}

function renderTasks() {
  if (!taskList) return;
  taskList.replaceChildren();

  tasks.forEach((task, index) => {
    const complete = statuses[task.id] === "Completed";
    const item = document.createElement("li");
    item.className = "patient-followup-item";
    if (index === 1) item.classList.add("patient-followup-item--highlight");
    item.dataset.status = complete ? "completed" : "pending";

    const number = document.createElement("span");
    number.className = "patient-followup-number";
    if (complete) number.classList.add("patient-followup-number--complete");
    number.textContent = String(index + 1).padStart(2, "0");

    const copy = document.createElement("div");
    copy.className = "patient-followup-copy";

    const title = document.createElement("h3");
    title.textContent = task.title;

    const description = document.createElement("p");
    description.textContent = task.description;
    copy.append(title, description);

    const trailing = document.createElement("div");
    trailing.className = "patient-followup-trailing";

    const status = document.createElement("span");
    status.className = "patient-followup-status";
    if (complete) status.classList.add("patient-followup-status--complete");
    status.textContent = statuses[task.id];

    trailing.append(status, createAction(task));
    item.append(number, copy, trailing);
    taskList.append(item);
  });
}

if (taskList) {
  taskList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-task-id]");
    if (!button) return;

    const task = tasks.find((item) => item.id === button.dataset.taskId);
    if (!task) return;

    statuses[task.id] = statuses[task.id] === "Completed" ? "Pending" : "Completed";
    saveStatuses();
    renderTasks();
  });
}

renderTasks();
