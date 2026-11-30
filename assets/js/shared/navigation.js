(function () {
  "use strict";
  var scriptUrl = document.currentScript && document.currentScript.src;
  var appBase = new URL("../../../", scriptUrl || location.href);
  var rootTarget = function (path) { return new URL(path, appBase).pathname; };
  var pathname = location.pathname;
  var role = document.body.dataset.shifaaRole ||
    (pathname.indexOf("/pages/patient/") >= 0 || /notifpat\.html$/.test(pathname) || /patient\.html$/.test(pathname) ? "patient" : "doctor");
  var loginTarget = rootTarget("pages/auth/login.html");
  var session = null;
  try { session = JSON.parse(localStorage.getItem("shifaaSession") || "null"); } catch (error) {}
  if (!session || !["doctor","patient"].includes(session.role) || !Number.isInteger(Number(session.accountId))) {
    if (location.pathname !== loginTarget) location.replace(loginTarget);
    return;
  }
  if (session.role !== role) {
    location.replace(rootTarget(session.role === "patient" ? "pages/patient/patient-my-health-file/index.html" : "pages/doctor/doctor-patients/index.html"));
    return;
  }
  var doctorItems = [
    { key: "patients", label: "Patients", path: "pages/doctor/doctor-patients/index.html", match: ["pages/doctor/doctor-patients/index.html", "docs/doctor.html"], icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>' },
    { key: "encounters", label: "Encounters", path: "pages/doctor/encounter.html", match: ["pages/doctor/encounter.html", "pages/doctor/encounter-details.html"], icon: '<path d="M7 3v4M17 3v4M4 9h16M5 5h14a2 2 0 0 1 2 2v12H3V7a2 2 0 0 1 2-2Z"/><path d="m8 14 2 2 5-5"/>' },
    { key: "followups", label: "Follow-ups", path: "pages/doctor/follow-ups.html", match: ["pages/doctor/follow-ups.html"], icon: '<path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="9"/><path d="M7 3 4 5M17 3l3 2"/>' },
    { key: "referrals", label: "Referrals", path: "pages/doctor/referrals.html", match: ["pages/doctor/referrals.html", "pages/doctor/create-referral.html"], icon: '<path d="M4 7h5l3 10h8"/><path d="m16 13 4 4-4 4M8 4l2 3-3 3"/>' },
    { key: "notifications", label: "Notifications", path: "docs/notif.html", match: ["docs/notif.html"], icon: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>' }
  ];
  var patientItems = [
    { key: "health-file", label: "Health File", path: "pages/patient/patient-my-health-file/index.html", match: ["pages/patient/patient-my-health-file/index.html", "docs/patient.html"], icon: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>' },
    { key: "documents", label: "Documents", path: "pages/patient/my-documents.html", match: ["pages/patient/my-documents.html"], icon: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>' },
    { key: "visits", label: "Visits", path: "pages/patient/my-visits.html", match: ["pages/patient/my-visits.html"], icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>' },
    { key: "referrals", label: "Referrals", path: "pages/patient/referrals.html", match: ["pages/patient/referrals.html"], icon: '<path d="M4 7h5l3 10h8"/><path d="m16 13 4 4-4 4M8 4l2 3-3 3"/>' },
    { key: "notifications", label: "Notifications", path: "docs/notifpat.html", match: ["docs/notifpat.html"], icon: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>' }
  ];
  var items = role === "patient" ? patientItems : doctorItems;
  var current = pathname.replace(appBase.pathname, "").replace(/^\//, "");
  var sidebar = document.querySelector("aside.sidebar");
  if (!sidebar) return;
  var logoTarget = role === "patient" ? patientItems[0].path : doctorItems[0].path;
  var links = items.map(function (item) {
    var active = item.match.indexOf(current) >= 0;
    return '<a class="nav-link' + (active ? ' active' : '') + '" href="' + rootTarget(item.path) + '"' +
      (active ? ' aria-current="page"' : '') + '><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">' +
      item.icon + '</svg><span>' + item.label + '</span></a>';
  }).join("");
  var profilePath = role === "patient" ? "pages/patient/profile.html" : "pages/doctor/profile.html";
  var accountLink = document.querySelector(".account-switch, #accountSwitch, .account-name, .account-button, button.account");
  if (accountLink) {
    accountLink.textContent = (session.name || (role === "patient" ? "Patient" : "Doctor")) + "  ▾";
    if (accountLink.tagName === "A") accountLink.setAttribute("href", rootTarget(profilePath));
    accountLink.removeAttribute("data-switch");
    if (accountLink.tagName === "BUTTON") accountLink.addEventListener("click", function () { location.assign(rootTarget(profilePath)); });
  }
  var profileAccount = document.querySelector("a.account");
  if (profileAccount) profileAccount.setAttribute("href", rootTarget(profilePath));
  if (role === "patient" && typeof getCurrentPatientProfile === "function") {
    var patientProfile = getCurrentPatientProfile();
    var profileForm = document.getElementById("patientProfileForm");
    if (patientProfile && profileForm) {
      var profileInputs = profileForm.querySelectorAll("input");
      if (profileInputs[0]) profileInputs[0].value = patientProfile.name;
      if (profileInputs[1]) profileInputs[1].value = patientProfile.email || "";
      if (profileInputs[4]) profileInputs[4].value = patientProfile.id;
    }
  }
  sidebar.className = "sidebar shifaa-sidebar";
  sidebar.setAttribute("aria-label", role === "patient" ? "Patient workspace navigation" : "Doctor workspace navigation");
  sidebar.innerHTML = '<div class="brand"><a href="' + rootTarget(logoTarget) + '" aria-label="Shifaa workspace"><img src="' +
    rootTarget("assets/images/logo/mainlogo.png") + '" alt="Shifaa"></a></div>' +
    '<div class="workspace-label">' + (role === "patient" ? "PATIENT SPACE" : "DOCTOR WORKSPACE") + '</div>' +
    '<div class="sidebar-divider"></div><nav class="primary-nav" aria-label="Main navigation">' + links + '</nav>' +
    '<div class="sidebar-bottom"><div class="sidebar-divider"></div><a class="nav-link profile-link' +
    (current === profilePath ? ' active' : '') + '" href="' + rootTarget(profilePath) + '"' +
    (current === profilePath ? ' aria-current="page"' : '') + '><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/></svg><span>Profile &amp; settings</span></a></div>' +
    '<div class="sidebar-foot">Your care, connected.</div><a class="nav-link shifaa-logout" href="' +
    rootTarget("pages/auth/login.html") + '" data-shifaa-logout><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/></svg><span>Log out</span></a>';
  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-shifaa-logout]")) {
      try { localStorage.removeItem("shifaaSession"); } catch (error) {}
    }
  });
})();
