# Frontend UI Plan (HCPS)

This document outlines the current state and features of the Health Care Portal System (HCPS) frontend user interface, developed using React.js and Bootstrap. All pages are currently UI-only with dummy data and no backend integration.

## 1. Core Setup

### React Application Initialization
-   Created using `npx create-react-app frontend`.
-   Located in the `frontend/` directory relative to the project root.

### Dependencies
-   `react-router-dom`: For client-side routing.
-   `bootstrap`: For UI components and styling.

### Folder Structure
-   `frontend/src/components/`: Contains reusable UI components like Header, Footer, NavigationBar.
-   `frontend/src/pages/`: Contains individual page components for different routes.
-   `frontend/src/App.js`: Main application component, handles routing.
-   `frontend/src/index.js`: Entry point, integrates Bootstrap CSS.

## 2. Common Layout Components

### Header (`frontend/src/components/Header.js`)
-   **Description:** Displays the main title of the application.
-   **Styling:** Uses Bootstrap `bg-primary`, `text-white`, `text-center`, `py-3`.

### Footer (`frontend/src/components/Footer.js`)
-   **Description:** Displays copyright information.
-   **Styling:** Uses Bootstrap `bg-dark`, `text-white`, `text-center`, `py-3`, `mt-auto`.

### NavigationBar (`frontend/src/components/NavigationBar.js`)
-   **Description:** Provides navigation links to various sections of the application.
-   **Links:** Home, Register, Login, Admin Dashboard, Doctor Dashboard, Patient Dashboard, Organ Donation.
-   **Styling:** Uses Bootstrap `navbar`, `navbar-expand-lg`, `navbar-light`, `bg-light`.

## 3. Public Pages (Accessible without Login)

### Home Page (`/`) (`frontend/src/pages/HomePage.js`)
-   **Description:** Landing page of HCPS.
-   **Content:**
    -   Hero section with a welcoming message and call-to-action buttons (Register Now, Login).
    -   "Key Features" section highlighting patient management, doctor collaboration, and organ donation.
    -   "About HCPS" section with a brief introduction to the system's mission.
-   **Styling:** Uses Bootstrap `jumbotron`, `text-center`, `bg-light`, `py-5`, `card`, `shadow-sm`.

### Registration Page (`/register`) (`frontend/src/pages/RegistrationPage.js`)
-   **Description:** Allows new users (Patients or Doctors) to register.
-   **Content:**
    -   Form with fields for: Role selection (Patient/Doctor), Full Name, Email, Password, Confirm Password, Address.
    -   Basic client-side validation for required fields, email format, and password matching.
    -   Dummy registration logic (console log and alert).
-   **Styling:** Uses Bootstrap `container`, `row`, `justify-content-center`, `card`, `form-label`, `form-control`, `is-invalid`, `invalid-feedback`, `btn`.

### Login Page (`/login`) (`frontend/src/pages/LoginPage.js`)
-   **Description:** Allows registered users to log in.
-   **Content:**
    -   Form with fields for: Role selection (Patient/Doctor/Admin), Email, Password.
    -   Basic client-side validation for required fields and email format.
    -   Dummy login logic with role-based redirection to respective dashboards (`/admin/dashboard`, `/doctor/dashboard`, `/patient/dashboard`).
-   **Styling:** Uses Bootstrap `container`, `row`, `justify-content-center`, `card`, `form-label`, `form-control`, `is-invalid`, `invalid-feedback`, `btn`.

## 4. Admin Module Pages (`/admin/*`)

### Admin Dashboard (`/admin/dashboard`) (`frontend/src/pages/AdminDashboard.js`)
-   **Description:** Central hub for administrators.
-   **Content:**
    -   Summary cards displaying dummy statistics for Total Doctors, Total Patients, and New Feedback.
    -   Quick action links to Doctor Management, Patient Management, and Feedback Listing.
-   **Styling:** Uses Bootstrap `card`, `text-white`, `bg-info`, `bg-success`, `bg-warning`, `list-group`.

### Doctor Management (`/admin/doctors`) (`frontend/src/pages/DoctorManagement.js`)
-   **Description:** Allows administrators to manage doctor accounts.
-   **Content:**
    -   Table displaying dummy doctor data (ID, Name, Email, Specialty, Phone).
    -   Action buttons (View, Edit, Delete - dummy functionality).
    -   "Add New Doctor" button (dummy).
-   **Styling:** Uses Bootstrap `table`, `table-striped`, `table-hover`, `btn`, `table-responsive`.

### Patient Management (Admin) (`/admin/patients`) (`frontend/src/pages/PatientManagement.js`)
-   **Description:** Allows administrators to manage patient accounts.
-   **Content:**
    -   Table displaying dummy patient data (ID, Name, Email, Date of Birth, Phone).
    -   Action buttons (View, Edit, Delete - dummy functionality).
    -   "Add New Patient" button (dummy).
-   **Styling:** Uses Bootstrap `table`, `table-striped`, `table-hover`, `btn`, `table-responsive`.

### Feedback Listing (`/admin/feedback`) (`frontend/src/pages/FeedbackListing.js`)
-   **Description:** Displays a read-only list of user feedback.
-   **Content:**
    -   List of dummy feedback entries, each showing subject, user, date, and message.
-   **Styling:** Uses Bootstrap `list-group`, `list-group-item`.

## 5. Doctor Module Pages (`/doctor/*`)

### Doctor Dashboard (`/doctor/dashboard`) (`frontend/src/pages/DoctorDashboard.js`)
-   **Description:** Central hub for doctors.
-   **Content:**
    -   Summary cards displaying dummy statistics for Upcoming Appointments, Total Patients, and Pending Requests.
    -   List of recent patients with their last visit date.
    -   Quick action links to Doctor Profile, Patient Management, and Patient History.
-   **Styling:** Uses Bootstrap `card`, `text-white`, `bg-primary`, `bg-success`, `bg-warning`, `list-group`, `badge`.

### Doctor Profile (`/doctor/profile`) (`frontend/src/pages/DoctorProfile.js`)
-   **Description:** Displays and allows editing of the doctor's profile information.
-   **Content:**
    -   Form displaying dummy doctor details (Name, Email, Specialty, Phone, Address, License Number, Biography).
    -   "Edit Profile" and "Save Changes" buttons (dummy functionality).
-   **Styling:** Uses Bootstrap `card`, `form-label`, `form-control`, `btn`.

### Patient Management (Doctor) (`/doctor/patients`) (`frontend/src/pages/PatientManagementDoctor.js`)
-   **Description:** Allows doctors to manage their assigned patients.
-   **Content:**
    -   Table displaying dummy patient data (ID, Name, Email, Last Visit, Condition).
    -   Action buttons (View History, Edit Record - dummy functionality).
    -   "Add New Patient" button (dummy).
-   **Styling:** Uses Bootstrap `table`, `table-striped`, `table-hover`, `btn`, `table-responsive`.

### Patient History (Doctor) (`/doctor/history/:patientId`) (`frontend/src/pages/PatientHistoryDoctor.js`)
-   **Description:** Displays the medical history of a specific patient for doctors.
-   **Content:**
    -   Uses `useParams` to retrieve a dummy `patientId` from the URL.
    -   Displays patient's name and date of birth.
    -   Accordion displaying dummy medical records (Date, Diagnosis, Treatment, Doctor).
-   **Styling:** Uses Bootstrap `accordion`, `accordion-item`, `accordion-header`, `accordion-body`.

## 6. Patient Module Pages (`/patient/*`)

### Patient Dashboard (`/patient/dashboard`) (`frontend/src/pages/PatientDashboard.js`)
-   **Description:** Central hub for patients.
-   **Content:**
    -   Summary cards displaying dummy statistics for Upcoming Appointments, Total Medical Records, and Unread Messages.
    -   Details of the next upcoming appointment.
    -   Quick action links to Profile, Medical History, and Organ Donation Portal.
-   **Styling:** Uses Bootstrap `card`, `text-white`, `bg-primary`, `bg-success`, `bg-info`, `list-group`.

### Patient Profile (`/patient/profile`) (`frontend/src/pages/PatientProfile.js`)
-   **Description:** Displays and allows editing of the patient's profile information.
-   **Content:**
    -   Form displaying dummy patient details (Name, Email, Date of Birth, Phone, Address, Blood Group, Allergies).
    -   Emergency Contact details (Name, Phone, Relationship).
    -   "Edit Profile" and "Save Changes" buttons (dummy functionality).
-   **Styling:** Uses Bootstrap `card`, `form-label`, `form-control`, `btn`.

### Patient History (Patient) (`/patient/history`) (`frontend/src/pages/PatientHistory.js`)
-   **Description:** Displays the patient's personal medical history.
-   **Content:**
    -   Accordion displaying dummy medical records (Date, Doctor, Specialty, Diagnosis, Treatment, Notes).
-   **Styling:** Uses Bootstrap `accordion`, `accordion-item`, `accordion-header`, `accordion-body`.

## 7. Organ Donation Module Pages

### Organ Donation Portal (`/organ-donation`) (`frontend/src/pages/OrganDonationPortal.js`)
-   **Description:** Gateway to organ donation functionalities.
-   **Content:**
    -   Informative alert welcoming users and explaining the portal's purpose.
    -   Cards with links to "Search for Organs" and "Become a Donor" (dummy).
    -   "Important Information" section with key facts about organ donation.
-   **Styling:** Uses Bootstrap `alert`, `card`, `btn`, `list-group`.

### Organ Search (`/organ-search`) (`frontend/src/pages/OrganSearch.js`)
-   **Description:** Allows authorized users to search for available organs.
-   **Content:**
    -   Filter section for Organ Type and Blood Type.
    -   Table displaying dummy available organ data (ID, Type, Blood Type, Compatibility, Location, Status, Donor ID).
    -   "Request" button (dummy functionality).
-   **Styling:** Uses Bootstrap `card`, `form-label`, `form-control`, `form-select`, `table`, `table-striped`, `table-hover`, `btn`, `badge`.
