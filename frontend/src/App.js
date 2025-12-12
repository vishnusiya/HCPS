import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/Auth/PrivateRoute';
import Layout from './components/Shared/Layout';  // Make sure this line is correct!

// Auth Components
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';

// Admin Components
import AdminDashboard from './components/Admin/AdminDashboard';
import ManageDoctors from './components/Admin/ManageDoctors';
import ManagePatients from './components/Admin/ManagePatients';
import ViewAppointments from './components/Admin/ViewAppointments';

// Doctor Components
import DoctorDashboard from './components/Doctor/DoctorDashboard';
import DoctorAppointments from './components/Doctor/DoctorAppointments';

// Patient Components
import PatientDashboard from './components/Patient/PatientDashboard';
import BookAppointment from './components/Patient/BookAppointment';
import MyAppointments from './components/Patient/MyAppointments';
import MedicalHistory from './components/Patient/MedicalHistory';
import OrganDonation from './components/Patient/OrganDonation';

// Public Components
import Home from './components/Public/Home';
import About from './components/Public/About';
import Contact from './components/Public/Contact';

// Styles
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes with Layout */}
            <Route element={<Layout />}>
              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={
                <PrivateRoute role="admin">
                  <AdminDashboard />
                </PrivateRoute>
              } />
              <Route path="/admin/doctors" element={
                <PrivateRoute role="admin">
                  <ManageDoctors />
                </PrivateRoute>
              } />
              <Route path="/admin/patients" element={
                <PrivateRoute role="admin">
                  <ManagePatients />
                </PrivateRoute>
              } />
              <Route path="/admin/appointments" element={
                <PrivateRoute role="admin">
                  <ViewAppointments />
                </PrivateRoute>
              } />

              {/* Doctor Routes */}
              <Route path="/doctor/dashboard" element={
                <PrivateRoute role="doctor">
                  <DoctorDashboard />
                </PrivateRoute>
              } />
              <Route path="/doctor/appointments" element={
                <PrivateRoute role="doctor">
                  <DoctorAppointments />
                </PrivateRoute>
              } />

              {/* Patient Routes */}
              <Route path="/patient/dashboard" element={
                <PrivateRoute role="patient">
                  <PatientDashboard />
                </PrivateRoute>
              } />
              <Route path="/patient/book-appointment" element={
                <PrivateRoute role="patient">
                  <BookAppointment />
                </PrivateRoute>
              } />
              <Route path="/patient/my-appointments" element={
                <PrivateRoute role="patient">
                  <MyAppointments />
                </PrivateRoute>
              } />
              <Route path="/patient/medical-history" element={
                <PrivateRoute role="patient">
                  <MedicalHistory />
                </PrivateRoute>
              } />
              <Route path="/patient/organ-donation" element={
                <PrivateRoute role="patient">
                  <OrganDonation />
                </PrivateRoute>
              } />
            </Route>

            {/* 404 Redirect */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;