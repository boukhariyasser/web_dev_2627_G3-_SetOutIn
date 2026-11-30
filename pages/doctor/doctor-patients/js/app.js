"use strict";
const patientRows = document.querySelectorAll("[data-patient-index]");
const patientCount = document.querySelector("#showingCount");

siteData.patients.forEach(function (patient, index) {
  const row = patientRows[index];

  if (row) {
    row.querySelector("[data-patient-initials]").textContent = patient.initials;
    row.querySelector("[data-patient-name]").textContent = patient.name;
    row.querySelector("[data-patient-id]").textContent = patient.id;
    row.querySelector("[data-patient-activity]").textContent = patient.lastActivity;
    row.querySelector("[data-patient-encounter]").textContent = patient.latestEncounter;
    row.dataset.id = patient.id;
    row.dataset.filter = patient.referralStatus;
    row.dataset.name = patient.name.toLowerCase();
    row.dataset.order = String(patient.activityOrder);
    const avatar = row.querySelector("[data-patient-initials]");
    avatar.classList.add("avatar-" + patient.avatarStyle);

    const profileButton = row.querySelector("[data-profile-button]");
    profileButton.dataset.patient = patient.name;
    profileButton.dataset.id = patient.id;
  }
});
const activeReferralCount = siteData.patients.filter(function (patient) {
  return patient.referralStatus === "active";
}).length;

patientCount.textContent =
  "Showing " + siteData.patients.length + " patients · " +
  activeReferralCount + " with active referrals";
