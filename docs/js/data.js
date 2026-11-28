"use strict";

// One object = all the hard-coded data of the site.
// Rule: the data decides what exists; the pages only show it.
const siteData = {
  // "Today" in the demo (the date of the visits shown on the doctor page)
  today: "2026-11-02",

  accounts: [
    { id: 1, name: "Dr. Samir Bensaid", address: "10 rue Larbi Ben M'hidi, Algiers", email: "samir@example.dz", username: "samir",  password: "Shifaa2026!", role: "doctor" },
    { id: 2, name: "Ahmed Benali",      address: "12 rue Didouche, Algiers",         email: "ahmed@example.dz", username: "ahmed",  password: "Care4ever",   role: "patient" },
    { id: 3, name: "Lina Haddad",       address: "5 avenue de l'ALN, Oran",          email: "lina@example.dz",  username: "lina",   password: "Loop2026!",   role: "patient" },
    { id: 4, name: "Yacine Karim",      address: "8 rue des Frères Bouadou, Blida",  email: "yacine@example.dz", username: "yacine", password: "Visit2026",  role: "patient" },
    { id: 5, name: "Meriem Ali",        address: "3 boulevard Zighoud Youcef, Annaba", email: "meriem@example.dz", username: "meriem", password: "Health2026", role: "patient" },
  ],

  // status: "waiting" | "accepted" | "progress" | "completed"
  referrals: [
    { id: 1, patientId: 2, doctor: "Dr. Nadia", updated: "2026-10-22", status: "waiting" },
    { id: 2, patientId: 3, doctor: "Dr. Nadia", updated: "2026-10-23", status: "accepted" },
    { id: 3, patientId: 4, doctor: "Dr. Amine", updated: "2026-10-24", status: "progress" },
    { id: 4, patientId: 5, doctor: "Dr. Samir", updated: "2026-10-21", status: "completed" },
    { id: 5, patientId: 3, doctor: "Dr. Amine", updated: "2026-10-18", status: "waiting" },
    { id: 6, patientId: 4, doctor: "Dr. Nadia", updated: "2026-10-15", status: "completed" },
  ],

  visits: [
    { id: 1, patientId: 2, date: "2026-11-02", time: "10:30", type: "Follow-up",        doctor: "Dr. Samir Bensaid" },
    { id: 2, patientId: 3, date: "2026-11-02", time: "11:00", type: "Referral review",  doctor: "Dr. Samir Bensaid" },
    { id: 3, patientId: 4, date: "2026-11-02", time: "14:15", type: "Consultation",     doctor: "Dr. Samir Bensaid" },
    { id: 4, patientId: 5, date: "2026-11-02", time: "15:00", type: "Consultation",     doctor: "Dr. Samir Bensaid" },
    { id: 5, patientId: 3, date: "2026-11-02", time: "16:30", type: "Follow-up",        doctor: "Dr. Samir Bensaid" },
  ],

  followUps: [
    { id: 1, patientId: 2, due: "2026-11-05", done: false },
    { id: 2, patientId: 3, due: "2026-11-06", done: false },
    { id: 3, patientId: 4, due: "2026-11-09", done: false },
    { id: 4, patientId: 5, due: "2026-10-30", done: false }, // overdue
    { id: 5, patientId: 2, due: "2026-10-20", done: true },
  ],

  // Timeline shown on the patient page
  careEvents: [
    { id: 1, patientId: 2, date: "2026-10-22", title: "Referral sent",         text: "Your doctor sent a referral." },
    { id: 2, patientId: 2, date: "2026-10-24", title: "Awaiting response",     text: "The receiving doctor has been notified; a response is pending." },
    { id: 3, patientId: 2, date: "2026-11-02", title: "Consultation recorded", text: "Your visit was documented by Dr. Samir Bensaid." },
        // Lina Haddad (3)
    { id: 4, patientId: 3, date: "2026-10-18", title: "Referral sent",         text: "Your doctor sent a referral." },
    { id: 5, patientId: 3, date: "2026-10-23", title: "Referral accepted",     text: "Dr. Nadia accepted your referral." },
    { id: 6, patientId: 3, date: "2026-11-02", title: "Consultation recorded", text: "Your visit was documented by Dr. Samir Bensaid." },

    // Yacine Karim (4)
    { id: 7, patientId: 4, date: "2026-10-15", title: "Referral sent",         text: "Your doctor sent a referral." },
    { id: 8, patientId: 4, date: "2026-10-24", title: "Referral in progress",  text: "Dr. Amine's clinic is handling your referral." },
    { id: 9, patientId: 4, date: "2026-11-02", title: "Consultation recorded", text: "Your visit was documented by Dr. Samir Bensaid." },

    // Meriem Ali (5)
    { id: 10, patientId: 5, date: "2026-10-21", title: "Referral completed",   text: "Your referral was completed." },
    { id: 11, patientId: 5, date: "2026-11-02", title: "Consultation recorded", text: "Your visit was documented by Dr. Samir Bensaid." },
  ],

  // audience: "doctor" | "patient"   icon: key used in notifications.js
  notifications: [
    { id: 1, audience: "doctor",  icon: "referral",  title: "Referral response received", text: "Dr. Nadia responded to the referral for Lina Haddad.", time: "10 min ago", read: false },
    { id: 2, audience: "doctor",  icon: "encounter", title: "Clinical encounter recorded", text: "Ahmed Benali’s follow-up consultation was recorded on 02 November at 10:30.", time: "1 hour ago", read: false },
    { id: 3, audience: "doctor",  icon: "clock",     title: "Follow-up overdue", text: "One patient follow-up task is overdue and needs review.", time: "Yesterday", read: true },
    { id: 4, audience: "doctor",  icon: "referral",  title: "New referral assigned", text: "A referral is waiting for your review.", time: "2 days ago", read: true },

    { id: 5, audience: "patient", icon: "referral",  title: "Referral update", text: "Your referral is awaiting a response from the receiving doctor.", time: "10 minutes ago", read: false },
    { id: 6, audience: "patient", icon: "visit",     title: "Visit recorded", text: "Your follow-up consultation with Dr. Samir Bensaid was recorded on 02 November at 10:30.", time: "Today", read: false },
    { id: 7, audience: "patient", icon: "clock",     title: "Care history updated", text: "A new event was added to your care timeline.", time: "Yesterday", read: true },
    { id: 8, audience: "patient", icon: "document",  title: "Document available", text: "A consultation summary is now available to view.", time: "2 days ago", read: true },
  ],
};
