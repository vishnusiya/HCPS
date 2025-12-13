import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/Shared/PrivateRoute';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Home from './components/Home/Home';
import AdminDashboard from './components/Admin/AdminDashboard';
import DoctorDashboard from './components/Doctor/DoctorDashboard';
import PatientDashboard from './components/Patient/PatientDashboard';
import Unauthorized from './components/Shared/Unauthorized';
import Layout from './components/Layout/Layout';
import ManageDoctors from './components/Admin/ManageDoctors';
import ManagePatients from './components/Admin/ManagePatients';
import BookAppointment from './components/Patient/BookAppointment';
import ViewAppointments from './components/Doctor/ViewAppointments';
import MedicalHistory from './components/Patient/MedicalHistory';
import OrganDonation from './components/Patient/OrganDonation';
import Feedback from './components/Patient/Feedback';

import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* public routes */}
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="unauthorized" element={<Unauthorized />} />
            <Route path="/" element={<Home />} />

            {/* private routes */}
            <Route element={<PrivateRoute allowedRoles={['admin']} />}>
              <Route path="admin" element={<AdminDashboard />} />
              <Route path="admin/doctors" element={<ManageDoctors />} />
              <Route path="admin/patients" element={<ManagePatients />} />
            </Route>
            <Route element={<PrivateRoute allowedRoles={['doctor']} />}>
              <Route path="doctor" element={<DoctorDashboard />} />
              <Route path="doctor/appointments" element={<ViewAppointments />} />
            </Route>
            <Route element={<PrivateRoute allowedRoles={['patient']} />}>
              <Route path="patient" element={<PatientDashboard />} />
              <Route path="patient/book-appointment" element={<BookAppointment />} />
              <Route path="patient/medical-history" element={<MedicalHistory />} />
              <Route path="patient/organ-donation" element={<OrganDonation />} />
              <Route path="patient/feedback" element={<Feedback />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
