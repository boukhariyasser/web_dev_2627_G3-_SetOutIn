# Shifa (شفاء) — Project Idea

## Project description
Shifa is a unified healthcare services platform for patients and healthcare providers. Patients can search for healthcare services and providers, review available services and time slots, request and manage appointments, receive notifications, review their appointment history, track follow-up tasks, and message the relevant provider about appointment coordination. Healthcare providers can maintain their professional profiles, publish services, manage availability and appointment requests, communicate with patients about coordination, and create follow-up tasks. Shifa is a semester web-development project, not a replacement for clinical judgement or a production hospital information system.

## Problem statement
**Patients need a simpler way to access and manage healthcare services because finding providers, organizing appointments, and keeping track of follow-up activities can require several separate tools and interactions.**

This is an initial problem hypothesis. The team must validate or revise it after interviewing at least two real potential users.

## Target users
- **Patients:** people who need to find healthcare services, request appointments, and keep track of visits and follow-up tasks.
- **Healthcare providers:** doctors or other authorized healthcare professionals who publish services, organize appointment availability, and coordinate follow-up with their own patients.

## Proposed services
1. **Healthcare directory and search:** Patients browse or filter providers and services by specialty, location, or service type.
2. **Provider profiles and service details:** Patients view a provider's profile, service descriptions, and available time slots.
3. **Appointment management:** Patients request, cancel, or reschedule appointments; providers accept or decline requests and manage their own schedules.
4. **Notifications and reminders:** The platform displays booking-status updates and reminders for upcoming appointments.
5. **Follow-up tasks:** Providers can add simple follow-up instructions or tasks for a patient to review and track.
6. **Patient–provider messaging:** Patients and providers can exchange messages related to appointment coordination and follow-up logistics.

These are six distinct services delivered within one platform, not six separate websites.

## User profiles and privileges

### 1. Patient
- Register, sign in, and manage their own basic profile.
- Search and filter healthcare providers and services.
- View provider profiles, service details, and available slots.
- Request, cancel, or reschedule their own appointments according to platform rules.
- View booking statuses, notifications, appointment history, and follow-up tasks.
- Message the provider relevant to their appointment or follow-up.
- Cannot publish services or manage other users' appointments or private information.

### 2. Healthcare Provider
- Register, sign in, and manage their own professional profile.
- Publish and update their own service listings.
- Set and update their own availability.
- View appointment requests relevant to their services and accept or decline them.
- View their own schedule and relevant bookings.
- Send appointment-coordination messages and create follow-up tasks for their patients.
- Cannot access unrelated providers' private bookings or another provider's service settings.

**The project has exactly two profiles: Patient and Healthcare Provider. There is no administrator profile and no fingerprint feature.**

## Example end-to-end journey
1. A patient searches for a service or specialty.
2. The patient opens a provider profile and selects an available time slot.
3. The patient submits an appointment request.
4. The system checks availability and prevents two confirmed bookings from using the same slot.
5. The provider accepts or declines the request, and the patient sees the updated status.
6. After the visit, the provider may add a follow-up task; the patient can review its status and their appointment history.

## Initial scope and feasibility
For a semester project, prioritize:
- Patient and provider registration/sign-in with role-based access.
- Service directory, search, and provider profiles.
- Appointment requests, status changes, cancellation/rescheduling, and basic slot validation.
- Notifications/reminders displayed in the platform.
- Provider-created follow-up tasks and a simple patient history.
- Messaging as an optional extension if time permits.

The course technologies may include HTML, CSS, JavaScript, React, PHP, and a database, following the module's progression.

## Out of scope
- Hospital-system integration or a production-grade electronic health record.
- Insurance processing, emergency dispatch, or electronic prescriptions.
- AI diagnosis or automated medical decisions.
- Fingerprint/biometric login.
- Real patient medical data during development.

Use fictional/sample data, protect account information, and make clear that Shifa does not replace professional medical advice.

## Lab eligibility
- **At least four services:** Shifa proposes six distinct services.
- **At least two profiles with different privileges:** Patient and Healthcare Provider have different permissions.
- **Feasible semester scope:** the project prioritizes a demonstrable web application and treats messaging as optional.
