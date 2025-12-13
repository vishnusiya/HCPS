HCPS – Backend & Database Design (Mapped to Current UI Pages)
1. Backend Overview

The backend of HCPS (Health Care Portal System) is developed using Python Django and Django REST Framework, following RESTful architecture.
It provides secure APIs to support all frontend UI pages and handles authentication, authorization, business logic, and database operations.

Backend Technologies

Python (Django)

Django REST Framework (DRF)

PostgreSQL (django.db.backends.postgresql)

Django ORM

Django Authentication

JWT Authentication (optional)

2. Backend App Structure (Mapped to UI)
backend/
│
├── accounts/        # Login, Registration, Roles
├── adminpanel/      # Admin dashboard & management
├── doctors/         # Doctor module
├── patients/        # Patient module
├── appointments/    # Appointments
├── medical/         # Medical history
├── organs/          # Organ donation & search
├── feedback/        # Feedback system
│
├── hcps_backend/
│   ├── settings.py
│   ├── urls.py
│
└── manage.py

3. Database Design (3NF – Summary)

All tables are normalized to Third Normal Form (3NF):

No redundant data

Clear primary and foreign keys

Separate tables for different entities

4. Backend & Database Mapping – UI Page Wise
4.1 Public Pages
4.1.1 Home Page (/)

Backend:

No authentication required

Optional API: /api/home/ (static content)

Database:

❌ No database interaction

4.2 Registration Page (/register)
Backend APIs

POST /api/accounts/register/

Logic

Create user with role (PATIENT / DOCTOR)

Password encrypted

Doctor accounts marked as approved = false

Database Tables Used

Users
Field	Purpose
id	Primary Key
username	Login username
email	User email
password	Encrypted password
role	Patient / Doctor

DoctorProfile
Field	Purpose
user_id (FK)	Link to Users
specialization	Doctor specialization
approved	Admin approval

PatientProfile
Field	Purpose
user_id (FK)	Link to Users
phone	Contact
address	Address

4.3 Login Page (/login)
Backend APIs

POST /api/accounts/login/

Logic

Authenticate user

Return JWT token (optional)

Return user role

Frontend Redirection

Admin → /admin/dashboard

Doctor → /doctor/dashboard

Patient → /patient/dashboard

Database Used

Users

5. Admin Module Backend Mapping
5.1 Admin Dashboard (/admin/dashboard)
Backend APIs

GET /api/admin/dashboard-stats/

Data Returned

Total doctors

Total patients

Appointments count

Organ donors count

Database Tables

Users

DoctorProfile

PatientProfile

Appointments

OrganDonors

5.2 Doctor Management (/admin/doctors)
Backend APIs

GET /api/admin/doctors/

POST /api/admin/doctors/

PUT /api/admin/doctors/{id}/

DELETE /api/admin/doctors/{id}/

Database Tables

Users

DoctorProfile

5.3 Patient Management (/admin/patients)
Backend APIs

GET /api/admin/patients/

PUT /api/admin/patients/{id}/

Database Tables

Users

PatientProfile

5.4 Feedback Listing (/admin/feedback)
Backend APIs

GET /api/admin/feedback/

Database Tables
Feedback
Field	Description
user_id	Patient
message	Feedback
created_at	Timestamp

6. Doctor Module Backend Mapping
6.1 Doctor Dashboard (/doctor/dashboard)
Backend APIs

GET /api/doctor/dashboard/

Database Tables

Appointments

Patients

6.2 Doctor Profile (/doctor/profile)
Backend APIs

GET /api/doctor/profile/

PUT /api/doctor/profile/

Database Tables

Users

DoctorProfile

6.3 Doctor Patient Management (/doctor/patients)
Backend APIs

GET /api/doctor/patients/

Database Tables

Appointments

PatientProfile

6.4 Patient History (/doctor/history/{id})
Backend APIs

GET /api/doctor/patient-history/{id}/

POST /api/doctor/patient-history/

Database Tables
MedicalHistory
Field	Purpose
patient_id	Patient
doctor_id	Doctor
diagnosis	Diagnosis
treatment	Treatment
7. Patient Module Backend Mapping
7.1 Patient Dashboard (/patient/dashboard)
Backend APIs

GET /api/patient/dashboard/

Database Tables

Appointments

MedicalHistory

7.2 Patient Profile (/patient/profile)
Backend APIs

GET /api/patient/profile/

PUT /api/patient/profile/

Database Tables

Users

PatientProfile

7.3 Patient History (/patient/history)
Backend APIs

GET /api/patient/history/

Database Tables

MedicalHistory

8. Organ Donation Module Backend Mapping
8.1 Organ Donation Portal (/organ-donation)
Backend APIs

POST /api/organs/register/

Database Tables
OrganDonors
Field	Description
user_id	Donor
organ	Organ type
blood_group	Blood group
status	Active/Inactive
8.2 Organ Search (/organ-search)
Backend APIs

GET /api/organs/search/?organ=&blood_group=

Database Tables

OrganDonors

9. Security & Permissions

Admin-only APIs protected via role check

Doctor-only APIs restricted

Patient-only APIs restricted

JWT used for authorization (optional)

10. Summary

The backend and database of HCPS are fully aligned with the existing frontend UI, follow 3NF normalization, use RESTful APIs, and meet IGNOU BCA academic standards.
This structure allows smooth frontend-backend integration in the next phase.