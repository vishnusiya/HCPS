import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  // Dummy data for demonstration
  const dashboardStats = {
    totalDoctors: 45,
    totalPatients: 120,
    newFeedback: 7,
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row">
        {/* Doctors Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-info h-100">
            <div className="card-body">
              <h5 className="card-title">Total Doctors</h5>
              <p className="card-text display-4">{dashboardStats.totalDoctors}</p>
              <Link to="/admin/doctors" className="btn btn-light">Manage Doctors</Link>
            </div>
          </div>
        </div>

        {/* Patients Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-success h-100">
            <div className="card-body">
              <h5 className="card-title">Total Patients</h5>
              <p className="card-text display-4">{dashboardStats.totalPatients}</p>
              <Link to="/admin/patients" className="btn btn-light">Manage Patients</Link>
            </div>
          </div>
        </div>

        {/* Feedback Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-warning h-100">
            <div className="card-body">
              <h5 className="card-title">New Feedback</h5>
              <p className="card-text display-4">{dashboardStats.newFeedback}</p>
              <Link to="/admin/feedback" className="btn btn-light">View Feedback</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h3>Quick Actions</h3>
        <div className="list-group">
          <Link to="/admin/doctors" className="list-group-item list-group-item-action">
            <i className="bi bi-person-plus-fill me-2"></i> Add New Doctor
          </Link>
          <Link to="/admin/patients" className="list-group-item list-group-item-action">
            <i className="bi bi-person-plus-fill me-2"></i> Add New Patient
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
