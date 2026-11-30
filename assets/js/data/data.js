"use strict";

const siteData = {
  currentPatientId: "SH-00124",
  currentDoctor: "Dr. Samir Bensaid",

  accounts: [
    {
      id: 1,
      name: "Dr. Samir Bensaid",
      address: "Shifaa Partner Clinic, Algiers, Algeria",
      email: "samir.bensaid@example.com",
      username: "samir",
      password: "doctor123",
      role: "doctor"
    },
    {
      id: 2,
      name: "Ahmed Benali",
      address: "Algiers, Algeria",
      email: "ahmed.benali@example.com",
      username: "ahmed",
      password: "patient123",
      role: "patient"
    },
    {
      id: 3,
      name: "Lina Haddad",
      address: "Blida, Algeria",
      email: "lina.haddad@example.com",
      username: "lina",
      password: "patient456",
      role: "patient"
    }
  ],

  patients: [
    {
      id: "SH-00124",
      name: "Ahmed Benali",
      initials: "AB",
      lastActivity: "Referral sent · 22 Oct",
      lastActivityDate: "2026-10-22",
      latestEncounter: "02 Nov · 10:30",
      referralStatus: "active",
      referralStatusText: "Referral sent",
      activityOrder: 1,
      avatarStyle: "blue"
    },
    {
      id: "SH-00125",
      name: "Lina Haddad",
      initials: "LH",
      lastActivity: "Referral accepted · 23 Oct",
      lastActivityDate: "2026-10-23",
      latestEncounter: "02 Nov · 11:00",
      referralStatus: "active",
      referralStatusText: "Referral accepted",
      activityOrder: 2,
      avatarStyle: "blue"
    },
    {
      id: "SH-00126",
      name: "Yacine Karim",
      initials: "YK",
      lastActivity: "Referral in progress · 24 Oct",
      lastActivityDate: "2026-10-24",
      latestEncounter: "02 Nov · 14:15",
      referralStatus: "active",
      referralStatusText: "Referral in progress",
      activityOrder: 3,
      avatarStyle: "blue"
    },
    {
      id: "SH-00127",
      name: "Meriem Ali",
      initials: "MA",
      lastActivity: "Referral completed · 25 Oct",
      lastActivityDate: "2026-10-25",
      latestEncounter: "02 Nov · 15:30",
      referralStatus: "completed",
      referralStatusText: "Referral completed",
      activityOrder: 4,
      avatarStyle: "blue"
    },
    {
      id: "SH-00128",
      name: "Sara Mansouri",
      initials: "SM",
      lastActivity: "Referral unable to complete · 26 Oct",
      lastActivityDate: "2026-10-26",
      latestEncounter: "02 Nov · 16:00",
      referralStatus: "unable",
      referralStatusText: "Referral unable to complete",
      activityOrder: 5,
      avatarStyle: "pale"
    }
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
    {
      id: "ENC-00318",
      patientId: "SH-00124",
      type: "Follow-up consultation",
      date: "2026-11-02",
      time: "10:30",
      location: "Shifaa partner clinic",
      referralId: "REF-00124",
      doctor: "Dr. Samir Bensaid",
      status: "completed",
      summary: "Follow-up after specialist assessment."
    },
    {
      id: "ENC-00317",
      patientId: "SH-00124",
      type: "Referral review",
      date: "2026-10-24",
      time: "11:00",
      location: "Receiving clinic",
      referralId: "REF-00124",
      doctor: "Dr. Samir Bensaid",
      status: "completed",
      summary: "Referral reviewed by the receiving clinic."
    },
    {
      id: "ENC-00316",
      patientId: "SH-00124",
      type: "Routine consultation",
      date: "2026-10-20",
      time: "09:30",
      location: "Your clinic",
      referralId: "",
      doctor: "Dr. Samir Bensaid",
      status: "completed",
      summary: "Routine check-up."
    },
    {
      id: "ENC-00315",
      patientId: "SH-00124",
      type: "Consultation",
      date: "2026-09-15",
      time: "14:00",
      location: "Your clinic",
      referralId: "",
      doctor: "Dr. Samir Bensaid",
      status: "completed",
      summary: "Initial consultation."
    }
  ],

  patientProfile: {
    id: "SH-00124",
    name: "Ahmed Benali",
    initials: "AB",
    email: "ahmed.benali@example.com",
    address: "Algiers, Algeria"
  },

  healthInformation: [
    {
      id: "HEALTH-SH-00124",
      patientId: "SH-00124",
      bloodGroup: "Not recorded",
      allergies: "Not recorded",
      medications: "No medication information recorded",
      medicalNotes: "No additional notes available",
      medicationsSummary: "View medications",
      notesSummary: "View medical notes"
    }
  ],

  documents: [
    {
      id: 1,
      patientId: "SH-00124",
      name: "Consultation summary",
      type: "PDF",
      fileType: "PDF",
      uploaded: "2026-10-22",
      available: true,
      status: "available",
      statusText: "PDF · Available",
      actionText: "View document",
      description: "Summary of a consultation recorded by your healthcare team."
    },
    {
      id: 2,
      patientId: "SH-00124",
      name: "Referral document",
      type: "PDF",
      fileType: "PDF",
      uploaded: "2026-10-22",
      available: true,
      status: "available",
      statusText: "PDF · Available",
      actionText: "View document",
      description: "Referral information shared with the receiving healthcare team."
    },
    {
      id: 3,
      patientId: "SH-00124",
      name: "Lab report",
      type: "PDF",
      fileType: "PDF",
      uploaded: null,
      available: false,
      status: "not-uploaded",
      statusText: "Not uploaded",
      actionText: "Not available",
      description: "This laboratory report has not been uploaded to your health file."
    }
  ],

  followUpTasks: [
    { id: 1, patientId: "SH-00124", date: "2026-12-05", time: "09:30", reason: "Medication review", status: "pending" },
    { id: 2, patientId: "SH-00125", date: "2026-12-08", time: "11:00", reason: "Chronic care follow-up", status: "confirmed" },
    { id: 3, patientId: "SH-00126", date: "2026-11-25", time: "14:15", reason: "Post-encounter monitoring", status: "completed" }
  ],

  timelineEvents: [
    {
      id: "EVT-001",
      date: "20 Oct",
      title: "Consultation",
      description: "A consultation was recorded.",
      category: "consultation",
      state: "completed"
    },
    {
      id: "EVT-002",
      date: "22 Oct",
      title: "Referral sent",
      description: "Referral sent to the receiving doctor.",
      category: "referral",
      state: "completed"
    },
    {
      id: "EVT-003",
      date: "24 Oct",
      title: "Referral under review",
      description: "The receiving clinic is reviewing the referral.",
      category: "review",
      state: "current"
    },
    {
      id: "EVT-004",
      date: "30 Oct",
      title: "Appointment",
      description: "Follow-up consultation scheduled.",
      category: "appointment",
      state: "upcoming"
    }
  ]
};

try {
  const savedFollowUps = JSON.parse(localStorage.getItem("shifaaFollowUpTasks") || "null");
  if (Array.isArray(savedFollowUps)) siteData.followUpTasks = savedFollowUps;
} catch (error) {
  // Keep the bundled demo records if browser storage is unavailable.
}
