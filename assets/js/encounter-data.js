"use strict";

const siteData = {
  // Patient whose space is shown in my-visits.html and my-documents.html
  currentPatientId: "SH-00124",
  // Doctor shown in the doctor workspace (encounter pages)
  currentDoctor: "Dr. Samir Bensaid",

  accounts: [
    { id: 1, name: "Samir Bensaid", address: "12 Rue Didouche Mourad, Algiers", email: "samir.bensaid@shifaa.dz", username: "sbensaid", password: "Doctor#2026" },
    { id: 2, name: "Ahmed Benali",  address: "5 Rue Hassiba Ben Bouali, Algiers", email: "ahmed.benali@mail.dz", username: "abenali", password: "Patient#124" },
    { id: 3, name: "Lina Haddad",   address: "18 Boulevard Zighout Youcef, Oran", email: "lina.haddad@mail.dz", username: "lhaddad", password: "Patient#125" }
  ],

  patients: [
    { id: "SH-00124", name: "Ahmed Benali" },
    { id: "SH-00125", name: "Lina Haddad" },
    { id: "SH-00126", name: "Yacine Karim" },
    { id: "SH-00127", name: "Meriem Ali" }
  ],

  encounterTypes: [
    "Follow-up consultation",
    "Consultation",
    "Referral review",
    "Specialist assessment"
  ],

  referrals: [
    { id: "REF-00124", patientId: "SH-00124", label: "Specialist assessment" },
    { id: "REF-00125", patientId: "SH-00125", label: "Cardiology review" },
    { id: "REF-00126", patientId: "SH-00126", label: "Imaging request" }
  ],

  encounters: [
    { id: "ENC-00318", patientId: "SH-00124", type: "Follow-up consultation", date: "2026-11-02", time: "10:30", location: "Shifaa partner clinic", referralId: "REF-00124", doctor: "Dr. Samir Bensaid", status: "completed", summary: "Follow-up after specialist assessment." },
    { id: "ENC-00317", patientId: "SH-00124", type: "Referral review",       date: "2026-10-24", time: "11:00", location: "Receiving clinic", referralId: "REF-00124", doctor: "Dr. Samir Bensaid", status: "completed", summary: "Referral reviewed by the receiving clinic." },
    { id: "ENC-00316", patientId: "SH-00124", type: "Routine consultation",  date: "2026-10-20", time: "09:30", location: "Your clinic", referralId: "", doctor: "Dr. Samir Bensaid", status: "completed", summary: "Routine check-up." },
    { id: "ENC-00315", patientId: "SH-00124", type: "Consultation",          date: "2026-09-15", time: "14:00", location: "Your clinic", referralId: "", doctor: "Dr. Samir Bensaid", status: "completed", summary: "Initial consultation." }
  ],

  documents: [
    { id: 1, patientId: "SH-00124", name: "Consultation summary", type: "PDF", uploaded: "2026-10-22", available: true },
    { id: 2, patientId: "SH-00124", name: "Referral document",    type: "PDF", uploaded: "2026-10-22", available: true },
    { id: 3, patientId: "SH-00124", name: "Lab report",           type: "PDF", uploaded: null,         available: false }
  ]
};
