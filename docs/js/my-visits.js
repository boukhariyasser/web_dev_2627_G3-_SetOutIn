"use strict";
/* my-visits.html – builds the visit timeline from the data.
   Filter buttons: "Recent" (3 latest visits) / "All visits". */

(function () {
  const RECENT_COUNT = 3;
  const timeline = document.querySelector(".visits-timeline");
  const buttons = document.querySelectorAll(".visits-filter");
  const title = document.getElementById("recent-title");
  const patient = getCurrentPatient();
  const patientCode = getCurrentPatientCode();
  showUserName(patient);
  const patientId = patient?.id;
  let mode = "recent";

  /* One visit -> one <li> (same classes as the original HTML) */
  function createVisitItem(enc, isLatest) {
    const li = el("li", "visits-item");

    const when = el("div", "visits-item__when");
    const parts = formatShortDate(enc.date);
    when.append(el("span", "", parts), el("strong", "", enc.time));

    const details = el("div", "visits-item__details");
    details.append(el("strong", "", enc.type), el("p", "", enc.location));
    li.dataset.id = enc.id;

    li.append(when, details, statusBadge("Completed", isLatest ? "completed" : "muted"));
    return li;
  }

  function render() {
    const mine = sortedEncounters().filter((encounter) => encounter.patientId === patientCode);
    const visitFallbacks = siteData.visits
      .filter((visit) => visit.patientId === patientId && !mine.some((encounter) => encounter.date === visit.date))
      .map((visit) => ({
        id: `VIS-${visit.id}`, date: visit.date, time: visit.time, type: visit.type,
        location: visit.doctor || "Clinic not recorded",
      }));
    const allMine = mine.concat(visitFallbacks).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
    const shown = mode === "recent" ? allMine.slice(0, RECENT_COUNT) : allMine;

    timeline.textContent = "";
    if (shown.length === 0) {
      timeline.append(el("li", "visits-item", "No visits are recorded in your health file yet."));
    } else {
      shown.forEach(function (enc, i) { timeline.append(createVisitItem(enc, i === 0)); });
    }

    /* Computed value: number of visits shown / total */
    title.textContent = (mode === "recent" ? "Recent visits" : "All visits") +
      " (" + shown.length + (mode === "recent" ? " of " + allMine.length : "") + ")";
  }

  buttons.forEach(function (btn, index) {
    btn.addEventListener("click", function () {
      mode = index === 0 ? "recent" : "all";
      buttons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("visits-filter--active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });

  render();
})();
