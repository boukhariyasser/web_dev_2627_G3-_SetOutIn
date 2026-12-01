"use strict";

// Keep every patient page tied to the same signed-in account.
(function () {
  if (typeof getCurrentPatient !== "function") return;
  const patient = getCurrentPatient();
  if (!patient) return;
  const code = patient.patientCode;
  showUserName(patient);
  document.querySelectorAll("[data-account-name]").forEach((node) => { node.textContent = patient.name; });
  document.querySelectorAll(".account").forEach((node) => { node.setAttribute("aria-label", `${patient.name} account`); });
  document.querySelectorAll("#patient-name, #patientName, [data-patient-name]").forEach((node) => { node.textContent = patient.name; });
  document.querySelectorAll("#patient-code, #patientId, [data-patient-code]").forEach((node) => { node.textContent = code; });
  const initials = document.getElementById("patientInitials");
  if (initials) initials.textContent = patient.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
  const profileName = document.querySelector("[data-profile-name]");
  const profileEmail = document.querySelector("[data-profile-email]");
  const profileCode = document.querySelector("[data-profile-code]");
  if (profileName) profileName.value = patient.name;
  if (profileEmail) profileEmail.value = patient.email || "";
  if (profileCode) profileCode.value = code;

  const referralRows = document.getElementById("patientReferralRows");
  if (referralRows && typeof siteData !== "undefined") {
    const statusLabels = { waiting: "Awaiting response", accepted: "Accepted", progress: "In progress", completed: "Completed" };
    const referrals = siteData.referrals.filter((referral) => referral.patientId === patient.id);
    referralRows.replaceChildren();
    referrals.forEach((referral) => {
      const status = statusLabels[referral.status] || "Awaiting response";
      const reference = referral.code || `REF-${String(100 + referral.id).padStart(5, "0")}`;
      const row = document.createElement("div");
      row.className = "patient-row";
      row.dataset.status = status;
      row.dataset.search = `${reference} ${patient.name} ${code} ${referral.doctor} ${referral.label || "Referral"} ${referral.updated}`;
      const id = document.createElement("div"); id.className = "referral-id";
      const idStrong = document.createElement("strong"); idStrong.textContent = reference;
      const idSmall = document.createElement("small"); idSmall.textContent = `${patient.name} · ${code}`;
      id.append(idStrong, idSmall);
      const sender = document.createElement("span"); sender.className = "sent-by"; sender.textContent = referral.doctor;
      const reason = document.createElement("span"); reason.textContent = referral.label || "Referral review";
      const date = document.createElement("span"); date.className = "date-cell"; date.textContent = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${referral.updated}T12:00:00`));
      const statusCell = document.createElement("span");
      const badge = document.createElement("i"); badge.className = `patient-status ${referral.status === "completed" ? "green" : "blue"}`; badge.textContent = status;
      statusCell.append(badge);
      const action = document.createElement("button"); action.className = "details-action"; action.dataset.ref = reference; action.textContent = "View details";
      row.append(id, sender, reason, date, statusCell, action);
      referralRows.append(row);
    });
    if (!referrals.length) {
      const empty = document.createElement("p"); empty.className = "health-empty-state"; empty.textContent = "No referrals have been recorded for your account yet.";
      referralRows.append(empty);
    }
    const count = document.getElementById("patientCount");
    if (count) count.textContent = `${referrals.length} referral${referrals.length === 1 ? "" : "s"}`;
  }
})();
