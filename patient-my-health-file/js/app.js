"use strict";
const patientProfile = siteData.patientProfile;
document.querySelector("#patientInitials").textContent = patientProfile.initials;
document.querySelector("#patientName").textContent = patientProfile.name;
document.querySelector("#patientId").textContent = patientProfile.id;
const healthRecord = siteData.healthInformation.find(function (record) {
  return record.patientId === patientProfile.id;
});
document.querySelectorAll("[data-health-field]").forEach(function (field) {
  const fieldName = field.dataset.healthField;
  field.textContent = healthRecord[fieldName];
});
const documentSlots = document.querySelectorAll("[data-document-index]");
documentSlots.forEach(function (slot) {
  const index = Number(slot.dataset.documentIndex);
  const record = siteData.documents[index];

  if (record) {
    slot.dataset.id = record.id;
    slot.querySelector(".document-name").textContent = record.name;
    slot.querySelector(".document-status").textContent = record.statusText;

    const icon = slot.querySelector(".document-icon");
    icon.classList.toggle("available", record.status === "available");
    icon.classList.toggle("unavailable", record.status !== "available");

    const statusLabel = slot.querySelector(".document-status");
    statusLabel.classList.toggle("available", record.status === "available");
    statusLabel.classList.toggle("unavailable", record.status !== "available");

    slot.classList.toggle("unavailable-row", record.status !== "available");

    const action = slot.querySelector("[data-document-action]");
    if (action) {
      action.textContent = record.actionText;
      action.dataset.id = record.id;
      action.disabled = record.status !== "available";
    }
  }
});
const timelineSlots = document.querySelectorAll("[data-timeline-index]");
timelineSlots.forEach(function (slot) {
  const index = Number(slot.dataset.timelineIndex);
  const event = siteData.timelineEvents[index];

  if (event) {
    slot.dataset.id = event.id;
    slot.querySelector(".health-event-date").textContent = event.date;
    slot.querySelector(".event-title").textContent = event.title;
    slot.querySelector(".event-description").textContent = event.description;
    slot.classList.toggle("current", event.state === "current");
    slot.setAttribute("aria-label", event.category + ": " + event.title);
  }
});
const availableDocumentCount = siteData.documents.filter(function (documentRecord) {
  return documentRecord.status === "available";
}).length;

document.querySelector("#availableDocumentsCount").textContent =
  availableDocumentCount + " of " + siteData.documents.length + " documents available";

document.querySelector("#documentRecordCount").textContent =
  siteData.documents.length + " records";
