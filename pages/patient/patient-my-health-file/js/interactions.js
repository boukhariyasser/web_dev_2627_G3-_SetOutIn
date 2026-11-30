"use strict";



const toastElement = document.querySelector("#toast");
const healthDetailDialog = document.querySelector("#healthDetailDialog");
const documentDialog = document.querySelector("#documentDialog");
const helpDialog = document.querySelector("#helpDialog");
const patientProfile = getCurrentPatientProfile() || siteData.patientProfile;
const patientDocuments = siteData.documents.filter(function (record) { return record.patientId === patientProfile.id; });
const patientTimeline = patientProfile.id === siteData.patientProfile.id ? siteData.timelineEvents : [];
const healthRecord = siteData.healthInformation.find(function (record) {
  return record.patientId === patientProfile.id;
}) || {
  medications: "No medication information recorded for this patient",
  medicalNotes: "No additional notes available for this patient"
};
document.querySelector("#patientInitials").textContent = patientProfile.initials;
document.querySelector("#patientName").textContent = patientProfile.name;
document.querySelector("#patientId").textContent = patientProfile.id;
document.querySelectorAll("[data-health-field]").forEach(function (field) {
  field.textContent = healthRecord[field.dataset.healthField] || "Not recorded";
});
document.querySelector("#availableDocumentsCount").textContent =
  patientDocuments.filter(function (record) { return record.status === "available"; }).length +
  " of " + patientDocuments.length + " documents available";
document.querySelector("#documentRecordCount").textContent = patientDocuments.length + " records";
let toastTimer;

function showHealthToast(message) {
  if (!toastElement) return;
  toastElement.textContent = message;
  toastElement.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(function () {
    toastElement.classList.remove("show");
  }, 2600);
}

function openHealthDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "open");
  }
}

function closeHealthDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.close === "function" && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

function createHealthIcon(symbolId) {
  const svgNamespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNamespace, "svg");
  const use = document.createElementNS(svgNamespace, "use");
  svg.setAttribute("aria-hidden", "true");
  use.setAttribute("href", symbolId);
  svg.appendChild(use);
  return svg;
}
function createOverviewDocument(record, index) {
  const button = document.createElement("button");
  button.className = "health-document-row";
  button.type = "button";
  button.dataset.documentRow = "";
  button.dataset.documentIndex = String(index);
  button.dataset.id = record.id;

  const icon = document.createElement("span");
  icon.className = "document-icon " + (record.status === "available" ? "available" : "unavailable");
  icon.appendChild(createHealthIcon("#i-file"));

  const copy = document.createElement("span");
  copy.className = "document-copy";
  const name = document.createElement("strong");
  name.className = "document-name";
  name.textContent = record.name;
  const status = document.createElement("small");
  status.className = "document-status " + (record.status === "available" ? "available" : "unavailable");
  status.textContent = record.statusText;
  copy.appendChild(name);
  copy.appendChild(status);

  button.appendChild(icon);
  button.appendChild(copy);
  button.setAttribute("aria-label", record.name + " — " + record.statusText);
  return button;
}

function createDocumentListRow(record, index) {
  const row = document.createElement("div");
  row.className = "document-list-row";
  row.dataset.documentIndex = String(index);
  row.dataset.id = record.id;

  const icon = document.createElement("span");
  icon.className = "document-icon " + (record.status === "available" ? "available" : "unavailable");
  icon.appendChild(createHealthIcon("#i-file"));

  const copy = document.createElement("span");
  copy.className = "document-copy";
  const name = document.createElement("strong");
  name.className = "document-name";
  name.textContent = record.name;
  const status = document.createElement("small");
  status.className = "document-status " + (record.status === "available" ? "available" : "unavailable");
  status.textContent = record.statusText;
  copy.appendChild(name);
  copy.appendChild(status);

  const action = document.createElement("button");
  action.className = "document-action";
  action.type = "button";
  action.dataset.documentAction = "";
  action.textContent = record.actionText;
  action.disabled = record.status !== "available";
  action.setAttribute("aria-label", record.actionText + ": " + record.name);

  row.appendChild(icon);
  row.appendChild(copy);
  row.appendChild(action);
  return row;
}

function createTimelineEvent(eventRecord) {
  const event = document.createElement("div");
  event.className = "health-event";
  event.dataset.id = eventRecord.id;
  if (eventRecord.state === "current") event.classList.add("current");
  event.setAttribute("aria-label", eventRecord.category + ": " + eventRecord.title);

  const date = document.createElement("span");
  date.className = "health-event-date";
  date.textContent = eventRecord.date;

  const icon = document.createElement("span");
  icon.className = "health-event-icon";
  const iconByCategory = {
    consultation: "#i-stethoscope",
    referral: "#i-referral",
    review: "#i-help",
    appointment: "#i-calendar"
  };
  icon.appendChild(createHealthIcon(iconByCategory[eventRecord.category] || "#i-file"));

  const title = document.createElement("strong");
  title.className = "event-title";
  title.textContent = eventRecord.title;

  const description = document.createElement("p");
  description.className = "event-description";
  description.textContent = eventRecord.description;

  event.appendChild(date);
  event.appendChild(icon);
  event.appendChild(title);
  event.appendChild(description);
  return event;
}

function buildDynamicPatientLists() {
  const overviewDocuments = document.querySelector('[data-dynamic-document-list="overview"]');
  const documentsTab = document.querySelector('[data-dynamic-document-list="documents"]');

  overviewDocuments.replaceChildren();
  documentsTab.replaceChildren();

  patientDocuments.forEach(function (record, index) {
    overviewDocuments.appendChild(createOverviewDocument(record, index));
    documentsTab.appendChild(createDocumentListRow(record, index));
  });

  document.querySelectorAll("[data-dynamic-timeline-list]").forEach(function (list) {
    list.replaceChildren();
    patientTimeline.forEach(function (eventRecord) {
      list.appendChild(createTimelineEvent(eventRecord));
    });
  });
}

function activateTab(tabName) {
  const tabs = document.querySelectorAll("[data-tab]");
  const views = document.querySelectorAll(".tab-view");

  tabs.forEach(function (tab) {
    const isActive = tab.dataset.tab === tabName;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });

  views.forEach(function (view) {
    view.hidden = view.id !== "tab-" + tabName;
  });
}
document.querySelectorAll("[data-tab]").forEach(function (tab) {
  tab.addEventListener("click", function () {
    activateTab(tab.dataset.tab);
  });

  tab.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const allTabs = Array.from(document.querySelectorAll("[data-tab]"));
    const currentIndex = allTabs.indexOf(tab);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (currentIndex + direction + allTabs.length) % allTabs.length;
    allTabs[nextIndex].focus();
    activateTab(allTabs[nextIndex].dataset.tab);
  });
});

function showHealthInformation(kind) {
  let title = "Health information";
  let message = "";

  if (kind === "medications") {
    title = "Medication information";
    message = healthRecord.medications;
  } else if (kind === "notes") {
    title = "Medical notes";
    message = healthRecord.medicalNotes;
  }

  document.querySelector("#healthDialogTitle").textContent = title;
  document.querySelector("#healthDialogText").textContent = message;
  openHealthDialog(healthDetailDialog);
}

function showDocument(documentIndex) {
  const record = patientDocuments[documentIndex];
  if (!record) return;

  if (record.status !== "available") {
    showHealthToast(record.name + " has not been uploaded yet.");
    return;
  }

  document.querySelector("#documentDialogTitle").textContent = record.name;
  document.querySelector("#documentDialogStatus").textContent = record.statusText;
  document.querySelector("#documentDialogText").textContent = record.description;
  openHealthDialog(documentDialog);
}
document.querySelectorAll("[data-health-action]").forEach(function (button) {
  button.addEventListener("click", function () {
    showHealthInformation(button.dataset.healthAction);
  });
});
document.addEventListener("click", function (event) {
  const overviewDocument = event.target.closest("[data-document-row]");
  if (overviewDocument) {
    showDocument(Number(overviewDocument.dataset.documentIndex));
    return;
  }

  const documentAction = event.target.closest("[data-document-action]");
  if (documentAction && !documentAction.disabled) {
    const documentRow = documentAction.closest("[data-document-index]");
    showDocument(Number(documentRow.dataset.documentIndex));
  }
});

document.querySelector("#helpButton").addEventListener("click", function () {
  openHealthDialog(helpDialog);
});

document.querySelector("#accountButton").addEventListener("click", function () {
  showHealthToast("Signed in as " + patientProfile.name + " · Patient space demo.");
});


[healthDetailDialog, documentDialog, helpDialog].forEach(function (dialog) {
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) closeHealthDialog(dialog);
  });
});
function renderPatientFollowups() {
  const list = document.querySelector("[data-patient-followups]");
  const patientId = patientProfile.id;
  const tasks = siteData.followUpTasks
    .filter(function (task) { return task.patientId === patientId; })
    .sort(function (a, b) { return (a.date + "T" + a.time).localeCompare(b.date + "T" + b.time); });
  list.replaceChildren();
  if (!tasks.length) {
    const empty = document.createElement("li");
    empty.className = "patient-followup-empty";
    empty.textContent = "Your care team has not added any follow-up tasks.";
    list.append(empty);
    return;
  }
  tasks.forEach(function (task) {
    const item = document.createElement("li");
    item.className = "patient-followup-item";
    const copy = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = task.reason;
    const when = document.createElement("p");
    when.textContent = task.date + " · " + task.time;
    const status = document.createElement("span");
    status.className = "patient-followup-status";
    status.textContent = task.status.charAt(0).toUpperCase() + task.status.slice(1);
    copy.append(title, when);
    item.append(copy, status);
    list.append(item);
  });
}
buildDynamicPatientLists();
renderPatientFollowups();
activateTab("overview");
if (location.hash === "#help") openHealthDialog(helpDialog);
