import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <Link to="/">
                <h1>HCPS</h1>
              </Link>
            </div>
            <nav className="nav">
              {user ? (
                <>
                  <span className="welcome-text">
                    Welcome, {user.name || user.email} ({user.role})
                  </span>
                  {user.role === 'admin' && (
                    <>
                      <Link to="/admin/dashboard" className="nav-link">Dashboard</Link>
                      <Link to="/admin/doctors" className="nav-link">Doctors</Link>
                      <Link to="/admin/patients" className="nav-link">Patients</Link>
                      <Link to="/admin/appointments" className="nav-link">Appointments</Link>
                    </>
                  )}
                  {user.role === 'doctor' && (
                    <>
                      <Link to="/doctor/dashboard" className="nav-link">Dashboard</Link>
                      <Link to="/doctor/appointments" className="nav-link">Appointments</Link>
                    </>
                  )}
                  {user.role === 'patient' && (
                    <>
                      <Link to="/patient/dashboard" className="nav-link">Dashboard</Link>
                      <Link to="/patient/book-appointment" className="nav-link">Book Appointment</Link>
                      <Link to="/patient/my-appointments" className="nav-link">My Appointments</Link>
                      <Link to="/patient/medical-history" className="nav-link">Medical History</Link>
                      <Link to="/patient/organ-donation" className="nav-link">Organ Donation</Link>
                    </>
                  )}
                  <button onClick={handleLogout} className="logout-btn">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/" className="nav-link">Home</Link>
                  <Link to="/about" className="nav-link">About</Link>
                  <Link to="/contact" className="nav-link">Contact</Link>
                  <Link to="/login" className="nav-link">Login</Link>
                  <Link to="/register" className="nav-link">Register</Link>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>
      
      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>
      
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} HCPS - Healthcare System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;