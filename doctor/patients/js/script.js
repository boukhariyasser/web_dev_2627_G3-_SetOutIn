"use strict";

(function initializePatients() {
  const data = window.siteData;
  const utils = window.ShifaaUtils;
  const form = document.querySelector("#patient-form");
  const rows = document.querySelector("[data-patient-rows]");
  const message = document.querySelector("[data-patient-message]");
  const search = document.querySelector("#patient-search");

  function render(filter = "") {
    const query = filter.trim().toLowerCase();
    const patients = data.patients.filter((patient) => `${patient.name} ${patient.id}`.toLowerCase().includes(query));
    rows.replaceChildren();
    if (!patients.length) {
      rows.append(utils.emptyRow(4, query ? "No matching patient records." : "No patient records have been added."));
      return;
    }
    for (const patient of patients) {
      const row = document.createElement("tr");
      for (const value of [patient.name, patient.id, patient.phone || patient.email || "—", utils.formatDate(patient.updated)]) {
        const cell = document.createElement("td");
        cell.textContent = value || "—";
        row.append(cell);
      }
      rows.append(row);
    }
  }

  if (search) search.addEventListener("input", () => render(search.value));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!window.ShifaaStorage.readSession()?.preview) {
      utils.message(message, "Patient creation needs the connected Shifaa service.", "error");
      return;
    }
    const values = new FormData(form);
    const id = String(values.get("id")).trim();
    if (data.patients.some((patient) => patient.id === id)) {
      utils.message(message, "A patient with this identification number already exists.", "error");
      return;
    }
    data.patients.push({
      id,
      name: String(values.get("name")).trim(),
      dob: values.get("dob"),
      phone: String(values.get("phone")).trim(),
      email: String(values.get("email")).trim(),
      sex: values.get("sex"),
      address: String(values.get("address")).trim(),
      updated: new Date().toISOString().slice(0, 10)
    });
    window.ShifaaStorage.save();
    utils.message(message, "Patient record added to this preview.", "success");
    form.reset();
    render(search?.value || "");
  });

  render();
})();
