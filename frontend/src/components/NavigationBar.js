import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import axios from 'axios'; // Import axios

const NavigationBar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // For now, no authentication token is sent. This will be added with JWT.
      await axios.post('http://localhost:8000/api/accounts/logout/');
      // Clear any local storage/session data related to authentication
      // For now, we'll just alert and redirect
      alert('Logged out successfully!');
      navigate('/login'); // Redirect to login page
    } catch (error) {
      console.error('Logout failed:', error.response ? error.response.data : error.message);
      alert('Logout failed. Please try again.');
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">HCPS</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0"> {/* Added me-auto for spacing */}
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/register">Register</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/login">Login</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/admin/dashboard">Admin Dashboard</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/doctor/dashboard">Doctor Dashboard</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/patient/dashboard">Patient Dashboard</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/organ-donation">Organ Donation</Link>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <button className="btn btn-outline-danger" onClick={handleLogout}>Logout</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;
