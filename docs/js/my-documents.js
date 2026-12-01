"use strict";
/* my-documents.html – builds the documents table from the data. */

(function () {
  const tbody = document.querySelector(".documents-table tbody");
  const subtitle = document.querySelector(".documents-panel__subtitle");
  const note = document.querySelector(".documents-note");
  const patient = getCurrentPatient();
  const patientCode = getCurrentPatientCode();
  showUserName(patient);
  document.querySelector("[data-patient-name]").textContent = patient?.name || "Patient";
  document.querySelector("[data-patient-code]").textContent = patientCode;

  /* Message area for the preview simulation */
  const preview = el("p", "documents-note");
  preview.setAttribute("role", "status");
  preview.hidden = true;
  note.after(preview);

  function createRow(doc) {
    const tr = el("tr");
    tr.dataset.id = doc.id;
    tr.classList.toggle("document-unavailable", !doc.available);

    const status = doc.available
      ? statusBadge("Available", "completed")
      : statusBadge("Not uploaded", "muted");

    const action = el("td");
    if (doc.available) {
      const link = el("a", "documents-link", "View");
      link.href = "#";
      link.dataset.id = doc.id;
      action.append(link);
    } else {
      action.append(el("span", "documents-empty", "—"));
    }

    const statusCell = el("td");
    statusCell.append(status);

    tr.append(
      el("td", "", doc.name),
      el("td", "", doc.type),
      el("td", "", doc.uploaded ? formatShortDate(doc.uploaded) : "Not recorded"),
      statusCell,
      action
    );
    return tr;
  }

  function render() {
    const mine = siteData.documents.filter(function (d) {
      return d.patientId === patientCode;
    });
    tbody.textContent = "";
    if (mine.length === 0) {
      const tr = el("tr");
      const td = el("td", "", "No documents have been shared with you yet.");
      td.colSpan = 5;
      tr.append(td);
      tbody.append(tr);
    } else {
      mine.forEach(function (d) { tbody.append(createRow(d)); });
    }

    /* Computed value */
    const available = mine.filter(function (d) { return d.available; }).length;
    subtitle.textContent = "Documents associated with your patient record · " +
      available + " of " + mine.length + " available.";
  }

  /* One listener on the table (event delegation) */
  tbody.addEventListener("click", function (e) {
    const link = e.target.closest(".documents-link");
    if (!link) return;
    e.preventDefault();
    const doc = siteData.documents.find(function (d) { return d.id === Number(link.dataset.id); });
    preview.textContent = "Opening preview of “" + doc.name + "” (prototype: no file attached).";
    preview.hidden = false;
  });

  render();
})();
