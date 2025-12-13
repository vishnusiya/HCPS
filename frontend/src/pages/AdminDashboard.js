import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    total_doctors: 0,
    total_patients: 0,
    total_appointments: 0,
    new_feedback: 0,
    total_organ_donors: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // For now, no authentication token is sent. This will be added with JWT.
        const response = await axios.get('http://localhost:8000/api/admin/dashboard-stats/');
        setDashboardData(response.data);
      } catch (err) {
        setError(err);
        console.error("Error fetching admin dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="container mt-4 text-center">Loading admin dashboard...</div>;
  }

  if (error) {
    return <div className="container mt-4 alert alert-danger">Error: {error.message}. Please ensure you are logged in as an admin.</div>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row">
        {/* Doctors Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-info h-100">
            <div className="card-body">
              <h5 className="card-title">Total Doctors</h5>
              <p className="card-text display-4">{dashboardData.total_doctors}</p>
              <Link to="/admin/doctors" className="btn btn-light">Manage Doctors</Link>
            </div>
          </div>
        </div>

        {/* Patients Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-success h-100">
            <div className="card-body">
              <h5 className="card-title">Total Patients</h5>
              <p className="card-text display-4">{dashboardData.total_patients}</p>
              <Link to="/admin/patients" className="btn btn-light">Manage Patients</Link>
            </div>
          </div>
        </div>

        {/* Appointments Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-primary h-100">
            <div className="card-body">
              <h5 className="card-title">Total Appointments</h5>
              <p className="card-text display-4">{dashboardData.total_appointments}</p>
              <Link to="/admin/appointments" className="btn btn-light">Manage Appointments</Link>
            </div>
          </div>
        </div>

        {/* Feedback Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-warning h-100">
            <div className="card-body">
              <h5 className="card-title">New Feedback</h5>
              <p className="card-text display-4">{dashboardData.new_feedback}</p>
              <Link to="/admin/feedback" className="btn btn-light">View Feedback</Link>
            </div>
          </div>
        </div>

        {/* Organ Donors Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-danger h-100">
            <div className="card-body">
              <h5 className="card-title">Total Organ Donors</h5>
              <p className="card-text display-4">{dashboardData.total_organ_donors}</p>
              <Link to="/admin/organ-donors" className="btn btn-light">Manage Donors</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h3>Quick Actions</h3>
        <div className="list-group">
          <Link to="/admin/doctors" className="list-group-item list-group-item-action">
            <i className="bi bi-person-plus-fill me-2"></i> Manage Doctors
          </Link>
          <Link to="/admin/patients" className="list-group-item list-group-item-action">
            <i className="bi bi-person-plus-fill me-2"></i> Manage Patients
          </Link>
          <Link to="/admin/feedback" className="list-group-item list-group-item-action">
            <i className="bi bi-chat-dots-fill me-2"></i> Review Patient Feedback
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
