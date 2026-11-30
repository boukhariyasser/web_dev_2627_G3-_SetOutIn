"use strict";


(function () {
  const $ = function (id) { return document.getElementById(id); };
  const form = $("encounter-form");
  const patientSel = $("patient");
  const typeSel = $("type");
  const refSel = $("referral");

  /* ---------- Build the selects from the data (createElement) ---------- */
  function fillPatients() {
    patientSel.textContent = "";
    siteData.patients.forEach(function (p) {
      const o = el("option", "", p.name + " · " + p.id);
      o.value = p.id;
      patientSel.append(o);
    });
    const requestedPatient = new URLSearchParams(window.location.search).get("patient");
    const patientExists = siteData.patients.some(function (patient) { return patient.id === requestedPatient; });
    patientSel.value = patientExists ? requestedPatient : siteData.currentPatientId;
  }
  function fillTypes() {
    typeSel.textContent = "";
    siteData.encounterTypes.forEach(function (t) {
      const o = el("option", "", t);
      o.value = t;
      typeSel.append(o);
    });
  }
  function fillReferrals() {        // only the referrals of the chosen patient
    refSel.textContent = "";
    siteData.referrals
      .filter(function (r) { return r.patientId === patientSel.value; })
      .forEach(function (r) {
        const o = el("option", "", r.id + " · " + r.label);
        o.value = r.id;
        refSel.append(o);
      });
    const none = el("option", "", "No related referral");
    none.value = "";
    refSel.append(none);
  }

  /* ---------- Summary card ---------- */
  function sync() {
    const p = findPatient(patientSel.value);
    $("sum-patient").textContent = p ? p.name : "—";
    $("sum-type").textContent = typeSel.value;
    $("sum-time").textContent = $("time").value || "--:--";
    $("sum-location").textContent = $("location").value.trim() || "—";

    const d = $("date").value;
    if (d) {
      $("sum-month").textContent = MONTHS_SHORT[parseDate(d).getMonth()].toUpperCase();
      $("sum-day").textContent = pad(parseDate(d).getDate());
    }
  }

  /* ---------- Message area (role="alert") ---------- */
  const message = el("p");
  message.setAttribute("role", "alert");
  message.hidden = true;
  form.querySelector(".encounter-form__actions").before(message);

  /* ---------- Rules ---------- */
  function validate() {
    if (!patientSel.value) return "Choose a patient.";
    if (!$("date").value) return "Enter the date of the encounter.";
    if ($("date").value > todayISO()) return "The encounter date cannot be in the future.";
    if (!$("time").value) return "Enter the time of the encounter.";
    if ($("location").value.trim() === "") return "Enter the clinic or location.";
    if ($("summary").value.trim().length < 10) return "The clinical summary must contain at least 10 characters.";
    return "";
  }

  function publishEncounterNotifications(enc) {
    try {
      const key = "shifaaNotifications";
      const events = JSON.parse(localStorage.getItem(key) || "[]");
      const patient = findPatient(enc.patientId);
      const patientName = patient ? patient.name : enc.patientId;
      const label = enc.type + " for " + patientName + " (" + enc.id + ")";
      events.push({
        id: "ENC-DOCTOR-" + enc.id, audience: "doctor", icon: "encounter",
        title: "Clinical encounter recorded", text: label + " was recorded successfully.",
        time: "Just now", createdAt: Date.now(), read: false, eventNotification: true
      });
      events.push({
        id: "ENC-PATIENT-" + enc.id, audience: "patient", patientName: patientName, icon: "visit",
        title: "Visit recorded", text: "Your " + enc.type.toLowerCase() + " was recorded by " + enc.doctor + ".",
        time: "Just now", createdAt: Date.now(), read: false, eventNotification: true
      });
      localStorage.setItem(key, JSON.stringify(events));
    } catch (error) {}
  }

  /* ---------- Events ---------- */
  patientSel.addEventListener("change", function () { fillReferrals(); sync(); });
  ["type", "date", "time", "location"].forEach(function (id) {
    $(id).addEventListener("input", sync);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const error = validate();
    if (error) { showMessage(message, error, "error"); return; }

    const enc = {
      id: nextEncounterId(),
      patientId: patientSel.value,
      type: typeSel.value,
      date: $("date").value,
      time: $("time").value,
      location: $("location").value.trim(),
      referralId: refSel.value,
      doctor: siteData.currentDoctor,
      status: "completed",
      summary: $("summary").value.trim()
    };

    if (saveEncounter(enc)) {
      publishEncounterNotifications(enc);
      window.location.href = "encounter-details.html?id=" + enc.id;
    } else {
      showMessage(message, "The encounter could not be saved in this browser.", "error");
    }
  });

  /* ---------- Start ---------- */
  fillPatients();
  fillTypes();
  fillReferrals();
  $("date").max = todayISO();
  sync();
})();
