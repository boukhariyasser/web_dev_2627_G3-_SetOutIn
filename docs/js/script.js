"use strict";

(function initializePatientHealthFile() {
  const utils = window.ShifaaUtils;
  const encounters = utils.patientRecords(window.siteData.encounters);
  const documents = utils.patientRecords(window.siteData.documents);
  const summary = document.querySelector("[data-medical-summary]");
  const encounterCount = document.querySelector('[data-health-count="encounters"]');
  const documentCount = document.querySelector('[data-health-count="documents"]');
  const timeline = document.querySelector("[data-health-timeline]");
  encounterCount.textContent = encounters.length;
  documentCount.textContent = documents.length;

  if (encounters.length) {
    timeline.replaceChildren();
    for (const encounter of encounters.slice(0, 5)) {
      const item = document.createElement("li");
      item.textContent = `${utils.formatDate(encounter.date)} · ${encounter.type || "Clinical encounter"}`;
      timeline.append(item);
    }
  }
  if (summary && window.siteData.patients.length) {
    const patient = window.siteData.patients.find((item) => item.id === utils.patientId());
    if (patient && (patient.conditions || patient.allergies || patient.medications)) {
      summary.textContent = [patient.conditions, patient.allergies, patient.medications].filter(Boolean).join(" · ");
    }
  }
})();
