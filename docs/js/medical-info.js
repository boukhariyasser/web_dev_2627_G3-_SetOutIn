"use strict";

const data = typeof siteData !== "undefined" ? siteData : null;
const currentUser = typeof getCurrentUser === "function" ? getCurrentUser() : null;
const defaultCode = data?.currentPatientId || "SH-00124";
const patientCode = currentUser?.role === "patient" && currentUser.patientCode
  ? currentUser.patientCode
  : defaultCode;
const patient = data?.patients?.find((item) => item.id === patientCode);
const patientName = patient?.name || currentUser?.name || "Ahmed Benali";
const records = data?.medicalRecords?.[patientCode] || {};

document.querySelector("#patient-name").textContent = patientName;
document.querySelector("#header-patient-name").textContent = patientName;
document.querySelector("#patient-code").textContent = patientCode;

const historyFields = {
  "medical-history": records.medicalHistory,
  "surgical-history": records.surgicalHistory,
  "family-history": records.familyHistory,
  "blood-group": records.bloodGroup,
};
Object.entries(historyFields).forEach(([id, value]) => {
  document.getElementById(id).textContent = value || "Not recorded";
});

const conditionList = document.querySelector("#condition-list");
const conditions = Array.isArray(records.conditions) ? records.conditions : [];
document.querySelector("#conditions-empty").hidden = conditions.length > 0;
conditions.forEach((condition) => {
  const item = document.createElement("li");
  item.className = "medical-condition-row";
  const details = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = condition.name || "Condition";
  const meta = document.createElement("p");
  meta.textContent = [condition.date, condition.notes].filter(Boolean).join(" · ");
  details.append(title, meta);
  const status = document.createElement("span");
  status.className = "medical-condition-status";
  status.textContent = condition.status || "Recorded";
  item.append(details, status);
  conditionList.append(item);
});

const medicationList = document.querySelector("#medication-list");
const medications = Array.isArray(records.medications) ? records.medications : [];
if (medications.length) {
  medicationList.replaceChildren();
  medications.forEach((medication) => {
    const row = document.createElement("tr");
    [medication.name, medication.dose, medication.frequency, medication.status || "Current"]
      .forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value || "Not recorded";
        row.append(cell);
      });
    medicationList.append(row);
  });
}

const allergyTags = document.querySelector("#allergy-tags");
const allergyCaution = document.querySelector("#allergy-caution");
const allergies = Array.isArray(records.allergies)
  ? records.allergies.filter(Boolean)
  : (typeof records.allergies === "string" && records.allergies.trim()
    ? [records.allergies.trim()]
    : []);
if (allergies.length) {
  allergyTags.replaceChildren();
  allergies.forEach((allergy) => {
    const tag = document.createElement("span");
    tag.className = "allergy-tag";
    tag.textContent = allergy;
    allergyTags.append(tag);
  });
  allergyCaution.textContent = "If this information is out of date, ask your healthcare provider to update it.";
}
