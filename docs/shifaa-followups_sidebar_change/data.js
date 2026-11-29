"use strict";

// All hard-coded data of the dynamic pages (Lab 6, Task 2)
const siteData = {
  accounts: [
    { id: 1, name: "Samir Bensaid", address: "12 Rue Didouche Mourad, Algiers", email: "samir.bensaid@shifaa.dz", username: "sbensaid", password: "doctor123" },
    { id: 2, name: "Nadia Haddad", address: "5 Boulevard Colonel Amirouche, Algiers", email: "nadia.haddad@shifaa.dz", username: "nhaddad", password: "care2026" },
    { id: 3, name: "Karim Messaoudi", address: "27 Rue Larbi Ben M'hidi, Oran", email: "karim.messaoudi@shifaa.dz", username: "kmessaoudi", password: "shifaa456" },
  ],
  followups: [
    { id: 1, patientNo: 1, name: "Sarah Ahmed",  date: "2026-11-10", time: "09:30", reason: "Post-treatment check", status: "pending" },
    { id: 2, patientNo: 2, name: "Yasmine Ali",  date: "2026-11-11", time: "11:00", reason: "Routine check-up",     status: "confirmed" },
    { id: 3, patientNo: 3, name: "Amine Karim",  date: "2026-11-12", time: "14:15", reason: "Recovery monitoring",  status: "completed" },
    { id: 4, patientNo: 4, name: "Lina Mansour", date: "2026-11-13", time: "10:00", reason: "Medication review",    status: "pending" },
  ],
};
