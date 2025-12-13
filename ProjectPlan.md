HCPS (Health Care Portal System) – Project Creation Steps
Corrected Master Prompt

Create a complete, evaluator-ready BCA final project titled HCPS (Health Care Portal System) using a Python (Django) backend configured with django.db.backends.postgresql, a React.js frontend, and a PostgreSQL database accessed via the Django ORM (normalized to 3NF), following RESTful architecture and Django Authentication with optional JWT, supporting Admin, Doctor, and Patient roles, in full compliance with IGNOU BCA academic evaluation standards.

Phase-wise Project Development Plan

The project must be developed step by step, starting with frontend setup first.

✅ PHASE 0: FRONTEND SETUP (FIRST PRIORITY)
Frontend Initialization

Create React application

Configure project folder structure

Install and configure:

React Router (for role-based routing)

Bootstrap (for UI)

Create common layout components:

Header

Footer

Navigation bar

Initial Pages (UI Only)

Home Page (Health Care Portal System)

Registration Page (UI only)

Login Page (UI only)

⚠️ No backend integration at this stage
⚠️ Axios Not use

PHASE 1: COMMON PUBLIC MODULES
1. Home Page – Health Care Portal System

Landing page of HCPS

Brief system introduction

Navigation links:

Home

Register

Login

Accessible without login

2. Registration Portal

UI for:

Patient Registration

Doctor Registration

Form validation (frontend level)

Role selection

3. Login Portal

Login form UI

Role-based redirection (static / placeholder)

Admin → Admin Dashboard

Doctor → Doctor Dashboard

Patient → Patient Dashboard

PHASE 2: ADMIN MODULE (ROLE: ADMIN)
4. Admin Module

Admin Dashboard

Doctor Management

Patient Management

Feedback Listing (read-only)

PHASE 3: DOCTOR MODULE (ROLE: DOCTOR)
5. Doctor Portal

Doctor Dashboard

Doctor Profile

Patient Management

Patient History

PHASE 4: PATIENT MODULE (ROLE: PATIENT)
6. Patient Portal

Patient Dashboard

Profile

Patient History

PHASE 5: ORGAN DONATION MODULE (COMMON)
7. Organ Donation Portal

Organ Donation Dashboard

Organ Search (Admin, Doctor, Patient)

PHASE 6: BACKEND IMPLEMENTATION (LATER)

Django + Django REST Framework

PostgreSQL (django.db.backends.postgresql)

Django ORM

Role-based permissions

JWT Authentication (optional)

PHASE 7: DATABASE DESIGN

Tables normalized to 3NF

Proper Primary & Foreign Keys

Tables:

Users

Doctors

Patients

Appointments

Medical History

Organ Donors

Organs

Feedback

✅ CURRENT TASK (CLEAR)

👉 Only set up the React frontend and UI pages first
👉 No backend, no API calls, no database yet
👉 node 20.19.0 (Currently using 64-bit executable)
👉 Python 3.11.0