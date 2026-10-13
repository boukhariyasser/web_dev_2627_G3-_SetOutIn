# Shifa (شفاء) — Project Idea

## Project description

Shifa is a healthcare services platform that brings several healthcare-related services together in one place. Patients can discover available services, request or manage appointments, find relevant care information, and follow their care journey. Healthcare providers can publish and manage the services they offer and organize appointments, while administrators manage platform users and content. Patient follow-up is one feature within a broader set of healthcare services, not the platform's only purpose.

## Problem statement

**Patients and people seeking healthcare services need a clear way to discover services and manage related appointments because healthcare information and service access can be spread across different channels.**

This statement is an initial hypothesis. The team should validate or revise it after speaking with real potential users.

## Target users

- **Patients and care seekers:** people looking for healthcare services, information, and appointment management.
- **Healthcare providers:** doctors, clinics, and other authorized healthcare professionals or service organizations offering services through the platform.
- **Administrators:** authorized team members responsible for platform users, service listings, and shared content.

## Proposed services

1. **Healthcare service directory:** Browse and search healthcare services by category and provider.
2. **Appointment requests and management:** Request, view, reschedule, or cancel appointments according to platform rules.
3. **Provider profiles:** View provider details, specialties, service descriptions, and contact or availability information.
4. **Care journey and follow-up:** Review upcoming follow-up actions and basic care-related reminders recorded through the platform.
5. **Health information and guidance:** Read reviewed general health information and service-preparation guidance.
6. **Notifications and reminders:** Receive reminders about appointment requests, confirmations, and upcoming visits.
7. **Patient service history:** View a simple history of the patient's platform appointments and service interactions.
8. **Administrative content management:** Allow authorized administrators to review and maintain service listings and informational content.

These are proposed features, not claims that clinical advice, electronic prescriptions, emergency response, or full hospital-record integration will be implemented.

## User profiles and privileges

### 1. Patient

- Create and manage their own account and basic profile.
- Browse and search published services and provider profiles.
- Submit appointment requests and view or manage their own appointments.
- View their own platform service history and follow-up reminders.
- Read published health information.
- Cannot publish provider services, manage other users, or access another patient's private information.

### 2. Healthcare Provider

- Create and maintain an authorized provider profile.
- Create and update service listings associated with their profile.
- View appointment requests relevant to their own services.
- Confirm, decline, or update the status of appointments according to platform rules.
- Maintain relevant availability and basic follow-up reminders.
- Cannot access unrelated providers' private records or administer all platform users.

### 3. Administrator

- Manage user accounts and role assignments.
- Review, publish, update, or remove service listings and general platform content.
- Moderate provider profiles and handle basic platform-management issues.
- View platform-level operational information needed for administration.
- Must not use administrative access as a reason to expose private patient information unnecessarily.

## Initial scope

For a semester-sized Web Development Lab 1 project, the first version should focus on account/profile management, role-based access, service discovery, provider profiles, appointment requests and status management, and a small administrative area for users and content. The care-journey feature can begin with simple reminders and appointment history. Use HTML, CSS, JavaScript, React, PHP, and a database as appropriate to the course and team skills.

The team should avoid over-scoping into hospital-system integration, insurance processing, emergency dispatch, electronic prescriptions, complex AI diagnosis, or a production-grade electronic health record. Use sample or fictional data during development, apply basic privacy safeguards, and do not present the platform as a substitute for professional medical advice.

## Mandatory lab constraints

- **At least four services:** the proposal lists eight distinct services.
- **At least two profiles with different privileges:** Patient, Healthcare Provider, and Administrator have distinct permissions.
- **Feasible initial scope:** the first version prioritizes core web-development functionality that can be demonstrated within one semester.
