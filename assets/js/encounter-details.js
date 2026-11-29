"use strict";
/* encounter-details.html – shows one encounter chosen with ?id=ENC-xxxxx
   (the latest encounter if no id is given). */

(function () {
  const params = new URLSearchParams(window.location.search);
  const enc = params.get("id") ? findEncounter(params.get("id")) : sortedEncounters()[0];

  const title = document.getElementById("details-title");
  const meta = document.querySelector(".details-meta");

  if (!enc) {
    title.textContent = "Encounter not found";
    meta.textContent = "No encounter matches this identifier.";
    document.querySelector(".details-layout").hidden = true;
    document.querySelector(".details-activity").hidden = true;
    document.querySelector(".details-head__actions .status").hidden = true;
    return;
  }

  const patient = findPatient(enc.patientId);
  const referral = findReferral(enc.referralId);
  const longDate = formatLongDate(enc.date);

  /* Header (text) */
  document.title = "SHIFAA | " + enc.id;
  title.textContent = enc.type;
  meta.textContent = longDate + " · " + enc.time + " · Encounter ID: " + enc.id;
  document.querySelector('.breadcrumb [aria-current="page"]').textContent = enc.id;

  /* Status badge (class from the data) */
  const badge = document.querySelector(".details-head__actions .status");
  const isDone = enc.status === "completed";
  badge.className = "status status--" + (isDone ? "completed" : "muted");
  badge.replaceChildren(el("span", "status__dot"), isDone ? "Completed" : "Pending");

  /* Visit overview rows */
  const rows = [
    ["Patient", patient ? patient.name + " · " + patient.id : enc.patientId],
    ["Visit type", enc.type],
    ["Date & time", longDate + " · " + enc.time],
    ["Location", enc.location],
    ["Related referral", referral ? referral.id + " · " + referral.label : "No related referral"],
    ["Clinical summary", enc.summary || "No summary recorded"]
  ];
  const list = document.querySelector(".details-list");
  list.textContent = "";
  rows.forEach(function (r) {
    const row = el("div", "details-list__row");
    row.append(el("dt", "", r[0]), el("dd", "", r[1]));
    list.append(row);
  });

  /* Activity timeline */
  const shortDay = formatDayMonth(enc.date);
  const steps = [
    [shortDay + " · " + enc.time, "Encounter recorded", enc.doctor + " documented this clinical encounter."],
    [shortDay + " · " + addMinutes(enc.time, 1), "Encounter added to patient file", "The visit is now available in the patient's central health file and care timeline."],
    ["Status", "Clinical record saved", "Encounter status: " + (isDone ? "Completed. No further action is pending." : "Pending.")]
  ];
  const timeline = document.querySelector(".details-timeline");
  timeline.textContent = "";
  steps.forEach(function (s) {
    const li = el("li");
    const body = el("div", "details-timeline__body");
    body.append(el("strong", "", s[1]), el("p", "", s[2]));
    li.append(el("span", "details-timeline__when", s[0]), body);
    timeline.append(li);
  });
})();
