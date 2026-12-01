"use strict";

// One object = all the hard-coded data of the site.
// Rule: the data decides what exists; the pages only show it.
const siteData = {
  // "Today" in the demo (the date of the visits shown on the doctor page)
  today: "2026-11-02",

  // Patient whose space is shown in my-visits.html and my-documents.html
  currentPatientId: "SH-00124",
  // Doctor shown in the doctor workspace (encounter pages)
  currentDoctor: "Dr. Samir Bensaid",

  // DEMO ONLY: fake passwords (doctor123 / patient123). Real apps store hashed passwords on a server, never in frontend JS.
  // patientCode links a patient account to the "SH-xxxxx" ids used in patients / encounters / documents
  accounts: [
    { id: 1, name: "Dr. Samir Bensaid", address: "10 rue Larbi Ben M'hidi, Algiers",   email: "samir@example.dz",   username: "samir",   password: "doctor123", role: "doctor" },
    { id: 2, name: "Ahmed Benali",      address: "12 rue Didouche, Algiers",           email: "ahmed@example.dz",   username: "ahmed",   password: "patient123",   role: "patient", patientCode: "SH-00124" },
    { id: 3, name: "Lina Haddad",       address: "5 avenue de l'ALN, Oran",            email: "lina@example.dz",    username: "lina",    password: "patient123",   role: "patient", patientCode: "SH-00125" },
    { id: 4, name: "Yacine Karim",      address: "8 rue des Frères Bouadou, Blida",    email: "yacine@example.dz",  username: "yacine",  password: "patient123",   role: "patient", patientCode: "SH-00126" },
    { id: 5, name: "Meriem Ali",        address: "3 boulevard Zighoud Youcef, Annaba", email: "meriem@example.dz",  username: "meriem",  password: "patient123",  role: "patient", patientCode: "SH-00127" },
    // Extra accounts that only existed in the first data file (role not given there)
    { id: 6, name: "Nadia Haddad",      address: "5 Boulevard Colonel Amirouche, Algiers", email: "nadia.haddad@shifaa.dz",    username: "nhaddad",    password: "doctor123",  role: "doctor" },
    { id: 7, name: "Karim Messaoudi",   address: "27 Rue Larbi Ben M'hidi, Oran",          email: "karim.messaoudi@shifaa.dz", username: "kmessaoudi", password: "doctor123", role: "doctor" },
  ],

  patients: [
    { id: "SH-00124", name: "Ahmed Benali" },
    { id: "SH-00125", name: "Lina Haddad" },
    { id: "SH-00126", name: "Yacine Karim" },
    { id: "SH-00127", name: "Meriem Ali" }
  ],

  // Fictional demonstration-only health summaries used to make the patient
  // Health File screens visible before a backend is connected.
  medicalRecords: {
    "SH-00124": { medicalHistory: "Seasonal asthma", surgicalHistory: "None reported", familyHistory: "Not provided", bloodGroup: "O+", medicalNotes: "Uses a rescue inhaler as needed.", conditions: [{ name: "Asthma", date: "2024-03-12", status: "Active", notes: "Seasonal symptoms" }], medications: [{ name: "Salbutamol inhaler", dose: "As prescribed", frequency: "As needed", status: "Current" }], allergies: ["Pollen"] },
    "SH-00125": { medicalHistory: "No history recorded", surgicalHistory: "None reported", familyHistory: "Not provided", bloodGroup: "A+", medicalNotes: "Cardiology referral review in progress.", conditions: [{ name: "Cardiology review", date: "2026-10-23", status: "Under review", notes: "Follow-up with receiving clinic" }], medications: [], allergies: [] },
    "SH-00126": { medicalHistory: "No history recorded", surgicalHistory: "None reported", familyHistory: "Not provided", bloodGroup: "B+", medicalNotes: "Imaging request is being handled by the receiving clinic.", conditions: [{ name: "Imaging request", date: "2026-10-24", status: "In progress", notes: "Awaiting clinic update" }], medications: [], allergies: ["Not provided"] },
    "SH-00127": { medicalHistory: "No history recorded", surgicalHistory: "None reported", familyHistory: "Not provided", bloodGroup: "AB+", medicalNotes: "Routine follow-up summary available.", conditions: [], medications: [{ name: "Medication review", dose: "See care team", frequency: "Not specified", status: "Review requested" }], allergies: [] },
  },

  encounterTypes: [
    "Follow-up consultation",
    "Consultation",
    "Referral review",
    "Specialist assessment"
  ],

  // status: "waiting" | "accepted" | "progress" | "completed"
  // code + label (only on the first 3) are what encounters[].referralId points to
  referrals: [
    { id: 1, patientId: 2, doctor: "Dr. Nadia", updated: "2026-10-22", status: "waiting",   code: "REF-00124", label: "Specialist assessment" },
    { id: 2, patientId: 3, doctor: "Dr. Nadia", updated: "2026-10-23", status: "accepted",  code: "REF-00125", label: "Cardiology review" },
    { id: 3, patientId: 4, doctor: "Dr. Amine", updated: "2026-10-24", status: "progress",  code: "REF-00126", label: "Imaging request" },
    { id: 4, patientId: 5, doctor: "Dr. Samir", updated: "2026-10-21", status: "completed" },
    { id: 5, patientId: 3, doctor: "Dr. Amine", updated: "2026-10-18", status: "waiting" },
    { id: 6, patientId: 4, doctor: "Dr. Nadia", updated: "2026-10-15", status: "completed" },
  ],

  encounters: [
    { id: "ENC-00318", patientId: "SH-00124", type: "Follow-up consultation", date: "2026-11-02", time: "10:30", location: "Shifaa partner clinic", referralId: "REF-00124", doctor: "Dr. Samir Bensaid", status: "completed", summary: "Follow-up after specialist assessment." },
    { id: "ENC-00317", patientId: "SH-00124", type: "Referral review",       date: "2026-10-24", time: "11:00", location: "Receiving clinic",      referralId: "REF-00124", doctor: "Dr. Samir Bensaid", status: "completed", summary: "Referral reviewed by the receiving clinic." },
    { id: "ENC-00316", patientId: "SH-00124", type: "Routine consultation",  date: "2026-10-20", time: "09:30", location: "Your clinic",           referralId: "",          doctor: "Dr. Samir Bensaid", status: "completed", summary: "Routine check-up." },
    { id: "ENC-00315", patientId: "SH-00124", type: "Consultation",          date: "2026-09-15", time: "14:00", location: "Your clinic",           referralId: "",          doctor: "Dr. Samir Bensaid", status: "completed", summary: "Initial consultation." },
    { id: "ENC-00314", patientId: "SH-00125", type: "Referral review",       date: "2026-10-23", time: "11:00", location: "Receiving clinic",      referralId: "REF-00125", doctor: "Dr. Nadia Saidi", status: "completed", summary: "Receiving clinic accepted the referral." },
    { id: "ENC-00313", patientId: "SH-00125", type: "Follow-up consultation",date: "2026-09-18", time: "09:30", location: "Your clinic",           referralId: "",          doctor: "Dr. Samir Bensaid", status: "completed", summary: "Routine follow-up." },
    { id: "ENC-00312", patientId: "SH-00126", type: "Consultation",          date: "2026-11-02", time: "14:15", location: "Shifaa partner clinic", referralId: "REF-00126", doctor: "Dr. Samir Bensaid", status: "completed", summary: "Consultation recorded." },
    { id: "ENC-00311", patientId: "SH-00126", type: "Imaging review",        date: "2026-10-24", time: "10:00", location: "Receiving clinic",      referralId: "REF-00126", doctor: "Dr. Amine", status: "completed", summary: "Imaging referral reviewed." },
    { id: "ENC-00310", patientId: "SH-00126", type: "Initial consultation", date: "2026-09-12", time: "13:30", location: "Your clinic",           referralId: "",          doctor: "Dr. Samir Bensaid", status: "completed", summary: "Initial consultation." },
    { id: "ENC-00309", patientId: "SH-00127", type: "Consultation",          date: "2026-11-02", time: "15:00", location: "Shifaa partner clinic", referralId: "",          doctor: "Dr. Samir Bensaid", status: "completed", summary: "Consultation recorded." },
    { id: "ENC-00308", patientId: "SH-00127", type: "Follow-up consultation",date: "2026-10-21", time: "10:30", location: "Your clinic",           referralId: "",          doctor: "Dr. Samir Bensaid", status: "completed", summary: "Follow-up after referral completion." },
    { id: "ENC-00307", patientId: "SH-00127", type: "Initial consultation", date: "2026-09-20", time: "15:30", location: "Your clinic",           referralId: "",          doctor: "Dr. Samir Bensaid", status: "completed", summary: "Initial consultation." }
  ],

  documents: [
    { id: 1, patientId: "SH-00124", name: "Consultation summary", type: "PDF", uploaded: "2026-10-22", available: true },
    { id: 2, patientId: "SH-00124", name: "Referral document",    type: "PDF", uploaded: "2026-10-22", available: true },
    { id: 3, patientId: "SH-00124", name: "Lab report",           type: "PDF", uploaded: null,         available: false },
    { id: 4, patientId: "SH-00125", name: "Referral summary", type: "PDF", uploaded: "2026-10-23", available: true },
    { id: 5, patientId: "SH-00125", name: "Cardiology notes", type: "PDF", uploaded: null, available: false },
    { id: 6, patientId: "SH-00126", name: "Imaging referral", type: "PDF", uploaded: "2026-10-24", available: true },
    { id: 7, patientId: "SH-00126", name: "Imaging report", type: "PDF", uploaded: null, available: false },
    { id: 8, patientId: "SH-00127", name: "Consultation summary", type: "PDF", uploaded: "2026-10-21", available: true },
    { id: 9, patientId: "SH-00127", name: "Follow-up plan", type: "PDF", uploaded: "2026-10-21", available: true }
  ],

  visits: [
    { id: 1, patientId: 2, date: "2026-11-02", time: "10:30", type: "Follow-up",       doctor: "Dr. Samir Bensaid" },
    { id: 2, patientId: 3, date: "2026-11-02", time: "11:00", type: "Referral review", doctor: "Dr. Samir Bensaid" },
    { id: 3, patientId: 4, date: "2026-11-02", time: "14:15", type: "Consultation",    doctor: "Dr. Samir Bensaid" },
    { id: 4, patientId: 5, date: "2026-11-02", time: "15:00", type: "Consultation",    doctor: "Dr. Samir Bensaid" },
    { id: 5, patientId: 3, date: "2026-11-02", time: "16:30", type: "Follow-up",       doctor: "Dr. Samir Bensaid" },
    { id: 6, patientId: 2, date: "2026-10-20", time: "09:30", type: "Routine consultation", doctor: "Dr. Samir Bensaid" },
    { id: 7, patientId: 2, date: "2026-09-15", time: "14:00", type: "Initial consultation", doctor: "Dr. Samir Bensaid" },
    { id: 8, patientId: 3, date: "2026-10-23", time: "11:00", type: "Referral review", doctor: "Dr. Nadia Saidi" },
    { id: 9, patientId: 3, date: "2026-09-18", time: "09:30", type: "Follow-up consultation", doctor: "Dr. Samir Bensaid" },
    { id: 10, patientId: 4, date: "2026-10-24", time: "10:00", type: "Imaging review", doctor: "Dr. Amine" },
    { id: 11, patientId: 4, date: "2026-09-12", time: "13:30", type: "Initial consultation", doctor: "Dr. Samir Bensaid" },
    { id: 12, patientId: 5, date: "2026-10-21", time: "10:30", type: "Follow-up consultation", doctor: "Dr. Samir Bensaid" },
    { id: 13, patientId: 5, date: "2026-09-20", time: "15:30", type: "Initial consultation", doctor: "Dr. Samir Bensaid" },
  ],

  // followUps (capital U): follow-up tasks of the doctor page
  followUps: [
    { id: 1, patientId: 2, due: "2026-11-05", done: false },
    { id: 2, patientId: 3, due: "2026-11-06", done: false },
    { id: 3, patientId: 4, due: "2026-11-09", done: false },
    { id: 4, patientId: 5, due: "2026-10-30", done: false }, // overdue
    { id: 5, patientId: 2, due: "2026-10-20", done: true },
  ],

  // followups (lowercase u): appointment list from the first data file
  followups: [
    { id: 1, patientNo: 1, name: "Sarah Ahmed",  date: "2026-11-10", time: "09:30", reason: "Post-treatment check", status: "pending" },
    { id: 2, patientNo: 2, name: "Yasmine Ali",  date: "2026-11-11", time: "11:00", reason: "Routine check-up",     status: "confirmed" },
    { id: 3, patientNo: 3, name: "Amine Karim",  date: "2026-11-12", time: "14:15", reason: "Recovery monitoring",  status: "completed" },
    { id: 4, patientNo: 4, name: "Lina Mansour", date: "2026-11-13", time: "10:00", reason: "Medication review",    status: "pending" },
  ],

  // Timeline shown on the patient page
  careEvents: [
    // Ahmed Benali (2)
    { id: 1,  patientId: 2, date: "2026-10-22", title: "Referral sent",          text: "Your doctor sent a referral." },
    { id: 2,  patientId: 2, date: "2026-10-24", title: "Awaiting response",      text: "The receiving doctor has been notified; a response is pending." },
    { id: 3,  patientId: 2, date: "2026-11-02", title: "Consultation recorded",  text: "Your visit was documented by Dr. Samir Bensaid." },

    // Lina Haddad (3)
    { id: 4,  patientId: 3, date: "2026-10-18", title: "Referral sent",          text: "Your doctor sent a referral." },
    { id: 5,  patientId: 3, date: "2026-10-23", title: "Referral accepted",      text: "Dr. Nadia accepted your referral." },
    { id: 6,  patientId: 3, date: "2026-11-02", title: "Consultation recorded",  text: "Your visit was documented by Dr. Samir Bensaid." },

    // Yacine Karim (4)
    { id: 7,  patientId: 4, date: "2026-10-15", title: "Referral sent",          text: "Your doctor sent a referral." },
    { id: 8,  patientId: 4, date: "2026-10-24", title: "Referral in progress",   text: "Dr. Amine's clinic is handling your referral." },
    { id: 9,  patientId: 4, date: "2026-11-02", title: "Consultation recorded",  text: "Your visit was documented by Dr. Samir Bensaid." },

    // Meriem Ali (5)
    { id: 10, patientId: 5, date: "2026-10-21", title: "Referral completed",     text: "Your referral was completed." },
    { id: 11, patientId: 5, date: "2026-11-02", title: "Consultation recorded",  text: "Your visit was documented by Dr. Samir Bensaid." },
  ],

  // audience: "doctor" | "patient"   icon: key used in notifications.js
  notifications: [
    { id: 1, audience: "doctor",  icon: "referral",  title: "Referral response received",  text: "Dr. Nadia responded to the referral for Lina Haddad.", time: "10 min ago", read: false },
    { id: 2, audience: "doctor",  icon: "encounter", title: "Clinical encounter recorded", text: "Ahmed Benali’s follow-up consultation was recorded on 02 November at 10:30.", time: "1 hour ago", read: false },
    { id: 3, audience: "doctor",  icon: "clock",     title: "Follow-up overdue",           text: "One patient follow-up task is overdue and needs review.", time: "Yesterday", read: true },
    { id: 4, audience: "doctor",  icon: "referral",  title: "New referral assigned",       text: "A referral is waiting for your review.", time: "2 days ago", read: true },

    { id: 5, audience: "patient", icon: "referral",  title: "Referral update",             text: "Your referral is awaiting a response from the receiving doctor.", time: "10 minutes ago", read: false },
    { id: 6, audience: "patient", icon: "visit",     title: "Visit recorded",              text: "Your follow-up consultation with Dr. Samir Bensaid was recorded on 02 November at 10:30.", time: "Today", read: false },
    { id: 7, audience: "patient", icon: "clock",     title: "Care history updated",        text: "A new event was added to your care timeline.", time: "Yesterday", read: true },
    { id: 8, audience: "patient", icon: "document",  title: "Document available",          text: "A consultation summary is now available to view.", time: "2 days ago", read: true },
  ],
};

// ---- Saved accounts (accounts created with the sign-up form) ----
// The data above is the fixed demo data. New accounts are kept in localStorage,
// which survives reloads and browser restarts, and are added back to siteData
// here, so every page that loads data.js can see them.
const USERS_KEY = "shifaa.users.v1";

// Returns the saved accounts. Throws if storage is blocked or the saved text is
// damaged, so that sign-up never overwrites data it could not read.
function readSavedAccounts() {
  const list = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  if (!Array.isArray(list)) throw new Error("Saved accounts are not a list.");
  return list;
}

// Add one saved account to siteData (safe to call twice for the same account).
function addToSiteData(account) {
  if (siteData.accounts.some((a) => a.id === account.id)) return;
  siteData.accounts.push(account);
  if (account.role !== "patient") return;

  const health = account.health || {};
  const toList = (text) => (text || "").split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);

  siteData.patients.push({ id: account.patientCode, name: account.name });
  siteData.medicalRecords[account.patientCode] = {
    medicalHistory: "No history recorded",
    surgicalHistory: "None reported",
    familyHistory: "Not provided",
    bloodGroup: health.bloodType || "Not provided",
    medicalNotes: "Details entered by the patient at sign-up.",
    conditions: toList(health.conditions).map((name) => ({ name, date: account.createdAt.slice(0, 10), status: "Self-reported", notes: "" })),
    medications: toList(health.medications).map((name) => ({ name, dose: "Not specified", frequency: "Not specified", status: "Self-reported" })),
    allergies: toList(health.allergies),
  };
}

try {
  readSavedAccounts().forEach(addToSiteData);
} catch (err) {
  console.warn("Could not load saved accounts:", err);
}
