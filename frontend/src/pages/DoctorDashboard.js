import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const DoctorDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    upcoming_appointments: 0,
    total_patients: 0,
    pending_requests: 0,
    recent_patients: [],
    doctor_name: 'Doctor',
    doctor_email: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // For now, no authentication token is sent. This will be added with JWT.
        const response = await axios.get('http://localhost:8000/api/doctors/dashboard/');
        setDashboardData(response.data);
      } catch (err) {
        setError(err);
        console.error("Error fetching doctor dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="container mt-4 text-center">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="container mt-4 alert alert-danger">Error: {error.message}. Please ensure you are logged in and have a doctor profile.</div>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Welcome, {dashboardData.doctor_name}!</h2>

      <div className="row">
        {/* Upcoming Appointments Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-primary h-100">
            <div className="card-body">
              <h5 className="card-title">Upcoming Appointments</h5>
              <p className="card-text display-4">{dashboardData.upcoming_appointments}</p>
              <Link to="/doctor/appointments" className="btn btn-light">View Appointments</Link>
            </div>
          </div>
        </div>

        {/* Total Patients Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-success h-100">
            <div className="card-body">
              <h5 className="card-title">Total Patients</h5>
              <p className="card-text display-4">{dashboardData.total_patients}</p>
              <Link to="/doctor/patients" className="btn btn-light">Manage Patients</Link>
            </div>
          </div>
        </div>

        {/* Pending Requests Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-warning h-100">
            <div className="card-body">
              <h5 className="card-title">Pending Requests</h5>
              <p className="card-text display-4">{dashboardData.pending_requests}</p>
              <Link to="/doctor/requests" className="btn btn-light">Review Requests</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h3>Recent Patients</h3>
        {dashboardData.recent_patients.length > 0 ? (
          <ul className="list-group">
            {dashboardData.recent_patients.map(patient => (
              <li key={patient.id} className="list-group-item d-flex justify-content-between align-items-center">
                {patient.name}
                <span className="badge bg-secondary">Last Visit: {patient.lastVisit}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="alert alert-info" role="alert">
            No recent patients.
          </div>
        )}
      </div>

      <div className="mt-4">
        <h3>Quick Actions</h3>
        <div className="list-group">
          <Link to="/doctor/profile" className="list-group-item list-group-item-action">
            <i className="bi bi-person-circle me-2"></i> Update My Profile
          </Link>
          <Link to="/doctor/patients" className="list-group-item list-group-item-action">
            <i className="bi bi-people-fill me-2"></i> View All Patients
          </Link>
          <Link to="/doctor/history" className="list-group-item list-group-item-action">
            <i className="bi bi-journal-medical me-2"></i> Access Patient History
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
