"use strict";

const data = typeof siteData !== "undefined" ? siteData : null;
const currentUser = typeof getCurrentUser === "function" ? getCurrentUser() : null;
const defaultCode = data?.currentPatientId || "SH-00124";
const patientCode = currentUser?.role === "patient" && currentUser.patientCode
  ? currentUser.patientCode
  : defaultCode;
const patient = data?.patients?.find((item) => item.id === patientCode);
const account = data?.accounts?.find((item) => item.patientCode === patientCode);
const patientName = patient?.name || currentUser?.name || "Ahmed Benali";
const patientNumber = account?.id || currentUser?.id || 2;

document.querySelector("#patient-name").textContent = patientName;
document.querySelector("#header-patient-name").textContent = patientName;
document.querySelector("#patient-code").textContent = patientCode;

const events = [];
(data?.careEvents || [])
  .filter((event) => event.patientId === patientNumber && !/consultation recorded/i.test(event.title))
  .forEach((event) => {
    events.push({
      id: "care-" + event.id,
      date: event.date,
      title: event.title,
      description: event.text,
      icon: /referral|response/i.test(event.title) ? "i-referral" : "i-help-circle",
    });
  });

const encounters = (data?.encounters || []).filter((encounter) => encounter.patientId === patientCode);
encounters.forEach((encounter) => {
  events.push({
    id: "encounter-" + encounter.id,
    date: encounter.date,
    title: encounter.type,
    description: [encounter.summary, encounter.time, encounter.doctor].filter(Boolean).join(" · "),
    icon: /referral/i.test(encounter.type) ? "i-referral" : "i-stethoscope",
  });
});

(data?.visits || [])
  .filter((visit) => visit.patientId === patientNumber)
  .forEach((visit) => {
    if (encounters.some((encounter) => encounter.date === visit.date)) return;
    events.push({
      id: "visit-" + visit.id,
      date: visit.date,
      title: visit.type || "Appointment",
      description: [visit.time, visit.doctor].filter(Boolean).join(" · "),
      icon: "i-calendar",
    });
  });

events.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));

const list = document.querySelector("#patient-timeline-list");
const empty = document.querySelector("#timeline-empty");
document.querySelector("#timeline-count").textContent =
  events.length + (events.length === 1 ? " update" : " updates");

if (!events.length) {
  empty.hidden = false;
} else {
  empty.hidden = true;
  events.forEach((event) => {
    const row = document.createElement("li");
    row.className = "patient-timeline-row";

    const date = document.createElement("time");
    date.className = "patient-timeline-date";
    date.dateTime = event.date;
    date.textContent = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
    }).format(new Date(event.date + "T12:00:00"));

    const marker = document.createElement("span");
    marker.className = "patient-timeline-marker";
    marker.setAttribute("aria-hidden", "true");
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#" + event.icon);
    icon.append(use);
    marker.append(icon);

    const body = document.createElement("div");
    body.className = "patient-timeline-copy";
    const title = document.createElement("h3");
    title.textContent = event.title;
    const description = document.createElement("p");
    description.textContent = event.description;
    body.append(title, description);

    row.append(date, marker, body);
    list.append(row);
  });
}
