"use strict";

(function () {
  const patient = getCurrentPatient();
  if (!patient) return;
  const code = patient.patientCode;
  const records = siteData.medicalRecords?.[code] || {};
  const accountId = patient.id;
  const notRecorded = "Not recorded";

  showUserName(patient);
  document.getElementById("patientName").textContent = patient.name;
  document.getElementById("patientId").textContent = code;
  const initials = document.getElementById("patientInitials");
  initials.textContent = patient.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();

  const meds = Array.isArray(records.medications) ? records.medications : [];
  const allergies = Array.isArray(records.allergies) ? records.allergies.filter(Boolean) : [];
  const fieldValues = {
    bloodGroup: records.bloodGroup || notRecorded,
    allergies: allergies.length ? allergies.join(", ") : (records.allergies || notRecorded),
    medications: meds.length ? meds.map((item) => item.name).filter(Boolean).join(", ") : notRecorded,
    medicationsSummary: meds.length ? `${meds.length} medication${meds.length === 1 ? "" : "s"}` : notRecorded,
    medicalNotes: records.medicalNotes || records.medicalHistory || notRecorded,
    notesSummary: records.medicalNotes || records.medicalHistory || notRecorded,
  };
  document.querySelectorAll("[data-health-field]").forEach((node) => {
    node.textContent = fieldValues[node.dataset.healthField] || notRecorded;
  });

  const documents = siteData.documents.filter((doc) => doc.patientId === code);
  document.querySelectorAll('[data-dynamic-document-list="overview"], [data-dynamic-document-list="documents"]').forEach((list) => {
    list.replaceChildren();
    if (!documents.length) {
      const empty = document.createElement("p");
      empty.className = "health-empty-state";
      empty.textContent = "No documents have been shared with you yet.";
      list.append(empty);
      return;
    }
    documents.forEach((doc) => {
      const row = document.createElement(list.dataset.dynamicDocumentList === "overview" ? "button" : "div");
      row.className = list.dataset.dynamicDocumentList === "overview" ? "health-document-row" : "document-list-row";
      if (row.tagName === "BUTTON") row.type = "button";
      row.dataset.documentId = String(doc.id);
      const icon = document.createElement("span");
      icon.className = "document-icon";
      icon.textContent = "▤";
      const copy = document.createElement("span");
      copy.className = "document-copy";
      const name = document.createElement("strong");
      name.className = "document-name";
      name.textContent = doc.name;
      const status = document.createElement("small");
      status.className = "document-status";
      status.textContent = doc.available ? `${doc.type} · Available` : "Not uploaded";
      copy.append(name, status);
      row.append(icon, copy);
      if (list.dataset.dynamicDocumentList === "documents") {
        const action = document.createElement("button");
        action.type = "button";
        action.className = "document-action";
        action.dataset.documentId = String(doc.id);
        action.textContent = doc.available ? "View" : "Unavailable";
        action.disabled = !doc.available;
        row.append(action);
      }
      list.append(row);
    });
  });
  const count = document.getElementById("availableDocumentsCount");
  if (count) count.textContent = `${documents.filter((doc) => doc.available).length} available`;
  const docCount = document.getElementById("documentRecordCount");
  if (docCount) docCount.textContent = `${documents.length} document${documents.length === 1 ? "" : "s"}`;

  const events = [];
  siteData.careEvents.filter((event) => event.patientId === accountId).forEach((event) => events.push({
    date: event.date, title: event.title, text: event.text, icon: /referral|response/i.test(event.title) ? "i-referral" : "i-help",
  }));
  siteData.encounters.filter((encounter) => encounter.patientId === code).forEach((encounter) => events.push({
    date: encounter.date, title: encounter.type, text: [encounter.summary, encounter.time].filter(Boolean).join(" · "), icon: "i-stethoscope",
  }));
  siteData.visits.filter((visit) => visit.patientId === accountId && !events.some((event) => event.date === visit.date)).forEach((visit) => events.push({
    date: visit.date, title: visit.type || "Visit", text: [visit.time, visit.doctor].filter(Boolean).join(" · "), icon: "i-calendar",
  }));
  events.sort((a, b) => b.date.localeCompare(a.date));
  document.querySelectorAll("[data-dynamic-timeline-list]").forEach((list) => {
    list.replaceChildren();
    if (!events.length) {
      const empty = document.createElement("p");
      empty.className = "health-empty-state";
      empty.textContent = "No care events have been recorded yet.";
      list.append(empty);
      return;
    }
    events.slice(0, 4).forEach((event) => {
      const row = document.createElement("div");
      row.className = "health-event";
      const date = document.createElement("span");
      date.className = "health-event-date";
      date.textContent = formatShortDate(event.date);
      const icon = document.createElement("span");
      icon.className = "health-event-icon";
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
      use.setAttribute("href", `#${event.icon}`);
      svg.append(use);
      icon.append(svg);
      const title = document.createElement("strong");
      title.className = "event-title";
      title.textContent = event.title;
      const description = document.createElement("p");
      description.className = "event-description";
      description.textContent = event.text;
      row.append(date, icon, title, description);
      list.append(row);
    });
  });

  document.querySelectorAll(".health-file-tabs [data-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = document.getElementById(`tab-${tab.dataset.tab}`);
      if (!target) return;
      document.querySelectorAll(".health-file-tabs [data-tab]").forEach((item) => {
        const selected = item === tab;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-selected", String(selected));
      });
      document.querySelectorAll(".tab-view").forEach((view) => { view.hidden = view !== target; });
    });
  });

  const help = document.getElementById("helpButton");
  help?.addEventListener("click", () => document.getElementById("helpDialog")?.showModal());
  document.addEventListener("click", (event) => {
    const action = event.target.closest("[data-health-action]");
    if (action) {
      const dialog = document.getElementById("healthDetailDialog");
      const key = action.dataset.healthAction;
      document.getElementById("healthDialogTitle").textContent = key === "medications" ? "Medications" : "Medical notes";
      document.getElementById("healthDialogText").textContent = key === "medications" ? fieldValues.medications : fieldValues.medicalNotes;
      dialog?.showModal();
    }
    const documentAction = event.target.closest("[data-document-id]");
    if (documentAction) {
      const doc = documents.find((item) => String(item.id) === documentAction.dataset.documentId);
      if (!doc) return;
      document.getElementById("documentDialogTitle").textContent = doc.name;
      document.getElementById("documentDialogStatus").textContent = doc.available ? `${doc.type} · Available` : "Not uploaded";
      document.getElementById("documentDialogText").textContent = doc.available
        ? `Shared on ${doc.uploaded ? formatShortDate(doc.uploaded) : "an unrecorded date"}. This demo does not contain the actual file.`
        : "This document has not been uploaded yet.";
      document.getElementById("documentDialog")?.showModal();
    }
  });
})();
