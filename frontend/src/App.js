import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import NavigationBar from './components/NavigationBar';
import HomePage from './pages/HomePage';
import RegistrationPage from './pages/RegistrationPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import DoctorManagement from './pages/DoctorManagement';
import PatientManagement from './pages/PatientManagement';
import FeedbackListing from './pages/FeedbackListing';
import DoctorDashboard from './pages/DoctorDashboard';
import DoctorProfile from './pages/DoctorProfile';
import PatientManagementDoctor from './pages/PatientManagementDoctor';
import PatientHistoryDoctor from './pages/PatientHistoryDoctor';
import PatientDashboard from './pages/PatientDashboard';
import PatientProfile from './pages/PatientProfile';
import PatientHistory from './pages/PatientHistory';
import OrganDonationPortal from './pages/OrganDonationPortal';
import OrganSearch from './pages/OrganSearch';
import AddDoctor from './pages/AddDoctor';
import AddPatient from './pages/AddPatient'; // Import AddPatient
import './App.css';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <NavigationBar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegistrationPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/doctors" element={<DoctorManagement />} />
            <Route path="/admin/doctors/add" element={<AddDoctor />} />
            <Route path="/admin/patients" element={<PatientManagement />} />
            <Route path="/admin/patients/add" element={<AddPatient />} /> {/* Add route for AddPatient */}
            <Route path="/admin/feedback" element={<FeedbackListing />} />
            <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
            <Route path="/doctor/profile" element={<DoctorProfile />} />
            <Route path="/doctor/patients" element={<PatientManagementDoctor />} />
            <Route path="/doctor/history/:patientId" element={<PatientHistoryDoctor />} />
            <Route path="/patient/dashboard" element={<PatientDashboard />} />
            <Route path="/patient/profile" element={<PatientProfile />} />
            <Route path="/patient/history" element={<PatientHistory />} />
            <Route path="/organ-donation" element={<OrganDonationPortal />} />
            <Route path="/organ-search" element={<OrganSearch />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
