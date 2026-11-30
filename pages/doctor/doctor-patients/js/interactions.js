"use strict";



const directory = document.querySelector("#patientRows");
const searchInput = document.querySelector("#patientSearch");
const globalSearchInput = document.querySelector("#topGlobalSearch");
const filterSelect = document.querySelector("#patientFilter");
const sortSelect = document.querySelector("#patientSort");
const countLabel = document.querySelector("#showingCount");
const emptyState = document.querySelector("#patientEmptyState");
const previousPageButton = document.querySelector("#previousPage");
const nextPageButton = document.querySelector("#nextPage");
const currentPageLabel = document.querySelector("#currentPage");
const addPatientDialog = document.querySelector("#addPatientDialog");
const addPatientForm = document.querySelector("#addPatientForm");
const profileDialog = document.querySelector("#profileDialog");
const toastElement = document.querySelector("#toast");

const PAGE_SIZE = 5;
let currentPage = 1;
let toastTimer;

function showToast(message) {
  if (!toastElement) return;
  toastElement.textContent = message;
  toastElement.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(function () {
    toastElement.classList.remove("show");
  }, 2600);
}

function openDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "open");
  }
}

function closeDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.close === "function" && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

function makeInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(function (part) {
    return part.charAt(0).toUpperCase();
  }).join("");
}

function createIconUse(symbolId) {
  const svgNamespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNamespace, "svg");
  const use = document.createElementNS(svgNamespace, "use");
  svg.setAttribute("aria-hidden", "true");
  use.setAttribute("href", symbolId);
  svg.appendChild(use);
  return svg;
}
function createPatientRow(patient) {
  const row = document.createElement("div");
  row.className = "directory-row directory-grid";

  const person = document.createElement("div");
  person.className = "directory-person";

  const avatar = document.createElement("span");
  avatar.className = "patient-avatar";
  avatar.dataset.patientInitials = "";

  const name = document.createElement("strong");
  name.dataset.patientName = "";

  const id = document.createElement("span");
  id.dataset.patientId = "";
  const activity = document.createElement("span");
  activity.dataset.patientActivity = "";
  const encounter = document.createElement("span");
  encounter.dataset.patientEncounter = "";

  const profileButton = document.createElement("button");
  profileButton.className = "view-profile-action";
  profileButton.type = "button";
  profileButton.dataset.profileButton = "";
  profileButton.appendChild(document.createTextNode("View profile "));
  profileButton.appendChild(createIconUse("#i-arrow"));

  person.appendChild(avatar);
  person.appendChild(name);
  row.appendChild(person);
  row.appendChild(id);
  row.appendChild(activity);
  row.appendChild(encounter);
  row.appendChild(profileButton);

  fillPatientRow(row, patient);
  return row;
}

function fillPatientRow(row, patient) {
  row.dataset.id = patient.id;
  row.dataset.filter = patient.referralStatus;
  row.dataset.name = patient.name.toLowerCase();
  row.dataset.order = String(patient.activityOrder);

  const avatar = row.querySelector("[data-patient-initials]");
  avatar.textContent = patient.initials || makeInitials(patient.name);
  avatar.classList.remove("avatar-blue", "avatar-pale");
  avatar.classList.add(patient.avatarStyle === "pale" ? "avatar-pale" : "avatar-blue");

  row.querySelector("[data-patient-name]").textContent = patient.name;
  row.querySelector("[data-patient-id]").textContent = patient.id;
  row.querySelector("[data-patient-activity]").textContent = patient.lastActivity;
  row.querySelector("[data-patient-encounter]").textContent = patient.latestEncounter || "Not scheduled";

  const profileButton = row.querySelector("[data-profile-button]");
  profileButton.dataset.patientId = patient.id;
  profileButton.setAttribute("aria-label", "View profile for " + patient.name);
}

function buildInitialDirectoryWithCreateElement() {
  directory.replaceChildren();
  siteData.patients.forEach(function (patient) {
    directory.appendChild(createPatientRow(patient));
  });
}

function ensureRowsExist() {
  siteData.patients.forEach(function (patient) {
    let row = Array.from(directory.querySelectorAll(".directory-row")).find(function (item) {
      return item.dataset.id === patient.id;
    });

    if (!row) {
      row = createPatientRow(patient);
      directory.appendChild(row);
    } else {
      fillPatientRow(row, patient);
    }
  });
}

function getVisiblePatients() {
  const query = searchInput.value.trim().toLowerCase();
  const filter = filterSelect.value;
  const sort = sortSelect.value;

  let results = siteData.patients.filter(function (patient) {
    const searchableText = [
      patient.name,
      patient.id,
      patient.lastActivity,
      patient.referralStatusText
    ].join(" ").toLowerCase();

    const matchesSearch = query === "" || searchableText.includes(query);
    const matchesFilter = filter === "all" ||
      (filter === "active" && patient.referralStatus === "active") ||
      (filter === "completed" && (patient.referralStatus === "completed" || patient.referralStatus === "unable"));

    return matchesSearch && matchesFilter;
  });

  results = results.slice();
  if (sort === "oldest") {
    results.sort(function (a, b) { return b.activityOrder - a.activityOrder; });
  } else if (sort === "name") {
    results.sort(function (a, b) { return a.name.localeCompare(b.name); });
  } else {
    results.sort(function (a, b) { return a.activityOrder - b.activityOrder; });
  }

  return results;
}

function renderDirectory() {
  ensureRowsExist();
  const results = getVisiblePatients();
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  currentPage = Math.min(currentPage, pageCount);

  const start = (currentPage - 1) * PAGE_SIZE;
  const pagePatients = results.slice(start, start + PAGE_SIZE);
  const visibleIds = new Set(pagePatients.map(function (patient) { return patient.id; }));

  Array.from(directory.querySelectorAll(".directory-row")).forEach(function (row) {
    row.hidden = !visibleIds.has(row.dataset.id);
  });

  pagePatients.forEach(function (patient, visibleIndex) {
    const row = Array.from(directory.querySelectorAll(".directory-row")).find(function (item) {
      return item.dataset.id === patient.id;
    });
    if (row) {
      row.hidden = false;
      row.classList.toggle("row-shaded", visibleIndex % 2 === 1);
      directory.appendChild(row);
    }
  });

  emptyState.hidden = results.length !== 0;
  countLabel.textContent = results.length === siteData.patients.length
    ? "Showing " + pagePatients.length + " patients"
    : "Showing " + pagePatients.length + " of " + results.length + " matching patients";

  currentPageLabel.textContent = String(currentPage);
  previousPageButton.disabled = currentPage === 1;
  nextPageButton.disabled = currentPage === pageCount;
  currentPageLabel.setAttribute("aria-label", "Page " + currentPage + " of " + pageCount);
}

function openPatientProfile(patientId) {
  const patient = siteData.patients.find(function (record) { return record.id === patientId; });
  if (!patient) return;

  document.querySelector("#profilePatientId").textContent = patient.id;
  document.querySelector("#profilePatientName").textContent = patient.name;
  document.querySelector("#profilePatientActivity").textContent =
    patient.lastActivity + ". Latest encounter: " + (patient.latestEncounter || "Not scheduled") + ".";
  document.querySelector("#recordPatientEncounter").href = "../encounter.html?patient=" + encodeURIComponent(patient.id);
  openDialog(profileDialog);
}
searchInput.addEventListener("input", function () {
  globalSearchInput.value = searchInput.value;
  currentPage = 1;
  renderDirectory();
});

globalSearchInput.addEventListener("input", function () {
  searchInput.value = globalSearchInput.value;
  currentPage = 1;
  renderDirectory();
});

filterSelect.addEventListener("change", function () {
  currentPage = 1;
  renderDirectory();
});

sortSelect.addEventListener("change", function () {
  currentPage = 1;
  renderDirectory();
});

previousPageButton.addEventListener("click", function () {
  if (currentPage > 1) {
    currentPage -= 1;
    renderDirectory();
  }
});

nextPageButton.addEventListener("click", function () {
  const pageCount = Math.max(1, Math.ceil(getVisiblePatients().length / PAGE_SIZE));
  if (currentPage < pageCount) {
    currentPage += 1;
    renderDirectory();
  }
});

directory.addEventListener("click", function (event) {
  const profileButton = event.target.closest("[data-profile-button]");
  if (profileButton) openPatientProfile(profileButton.dataset.patientId);
});

document.querySelector("#openAddPatient").addEventListener("click", function () {
  addPatientForm.reset();
  document.querySelector("#newPatientId").value = "SH-" + String(129 + siteData.patients.length - 5).padStart(5, "0");
  openDialog(addPatientDialog);
});

addPatientForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.querySelector("#newPatientName").value.trim();
  const idInput = document.querySelector("#newPatientId");
  const id = idInput.value.trim().toUpperCase();
  const activity = document.querySelector("#newPatientActivity").value.trim() || "Patient added · Today";

  idInput.setCustomValidity("");
  if (siteData.patients.some(function (patient) { return patient.id.toUpperCase() === id; })) {
    idInput.setCustomValidity("This SHIFAA Patient ID already exists.");
    idInput.reportValidity();
    return;
  }

  if (!name || !id) {
    addPatientForm.reportValidity();
    return;
  }

  const nextOrder = siteData.patients.reduce(function (highest, patient) {
    return Math.max(highest, patient.activityOrder);
  }, 0) + 1;

  const newPatient = {
    id: id,
    name: name,
    initials: makeInitials(name),
    lastActivity: activity,
    lastActivityDate: new Date().toISOString().slice(0, 10),
    latestEncounter: "Not scheduled",
    referralStatus: "active",
    referralStatusText: "Patient added",
    activityOrder: nextOrder,
    avatarStyle: "blue"
  };

  siteData.patients.push(newPatient);
  searchInput.value = "";
  globalSearchInput.value = "";
  filterSelect.value = "all";
  sortSelect.value = "recent";
  currentPage = Math.ceil(siteData.patients.length / PAGE_SIZE);
  renderDirectory();
  closeDialog(addPatientDialog);
  showToast("Patient added to this browser session.");
  addPatientForm.reset();
});
document.querySelectorAll("[data-close]").forEach(function (button) {
  button.addEventListener("click", function () {
    closeDialog(document.getElementById(button.dataset.close));
  });
});

[addPatientDialog, profileDialog].forEach(function (dialog) {
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) closeDialog(dialog);
  });
});

document.querySelector("#accountButton").addEventListener("click", function () {
  showToast("Signed in as Dr. Samir Bensaid · Doctor workspace demo.");
});

document.querySelectorAll("[data-demo-nav]").forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    showToast(link.textContent.trim() + " is outside the two-page Lab 6 demo.");
  });
});

buildInitialDirectoryWithCreateElement();
renderDirectory();
