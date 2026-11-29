"use strict";
/* my-visits.html – builds the visit timeline from the data.
   Filter buttons: "Recent" (3 latest visits) / "All visits". */

(function () {
  const RECENT_COUNT = 3;
  const timeline = document.querySelector(".visits-timeline");
  const buttons = document.querySelectorAll(".visits-filter");
  const title = document.getElementById("recent-title");
  let mode = "recent";

  /* One visit -> one <li> (same classes as the original HTML) */
  function createVisitItem(enc, isLatest) {
    const li = el("li", "visits-item");

    const when = el("div", "visits-item__when");
    const parts = formatDayMonth(enc.date);
    when.append(el("span", "", parts), el("strong", "", enc.time));

    const details = el("div", "visits-item__details");
    const encounterLink = el("a", "visits-item__link", enc.type);
    encounterLink.href = "encounter-details.html?id=" + encodeURIComponent(enc.id);
    details.append(encounterLink, el("p", "", enc.location));
    li.dataset.id = enc.id;

    li.append(when, details, statusBadge("Completed", isLatest ? "completed" : "muted"));
    return li;
  }

  function render() {
    const mine = sortedEncounters().filter(function (e) {
      return e.patientId === siteData.currentPatientId;
    });
    const shown = mode === "recent" ? mine.slice(0, RECENT_COUNT) : mine;

    timeline.textContent = "";
    if (shown.length === 0) {
      timeline.append(el("li", "visits-item", "No visits are recorded in your health file yet."));
    } else {
      shown.forEach(function (enc, i) { timeline.append(createVisitItem(enc, i === 0)); });
    }

    /* Computed value: number of visits shown / total */
    title.textContent = (mode === "recent" ? "Recent visits" : "All visits") +
      " (" + shown.length + (mode === "recent" ? " of " + mine.length : "") + ")";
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
