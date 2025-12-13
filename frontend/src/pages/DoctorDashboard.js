import React from 'react';
import { Link } from 'react-router-dom';

const DoctorDashboard = () => {
  // Dummy data for demonstration
  const dashboardStats = {
    upcomingAppointments: 5,
    totalPatients: 75,
    pendingRequests: 3,
  };

  const recentPatients = [
    { id: 101, name: 'John Doe', lastVisit: '2025-12-10' },
    { id: 102, name: 'Jane Smith', lastVisit: '2025-12-08' },
    { id: 103, name: 'Peter Jones', lastVisit: '2025-12-05' },
  ];

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Doctor Dashboard</h2>

      <div className="row">
        {/* Upcoming Appointments Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-primary h-100">
            <div className="card-body">
              <h5 className="card-title">Upcoming Appointments</h5>
              <p className="card-text display-4">{dashboardStats.upcomingAppointments}</p>
              <Link to="/doctor/appointments" className="btn btn-light">View Appointments</Link>
            </div>
          </div>
        </div>

        {/* Total Patients Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-success h-100">
            <div className="card-body">
              <h5 className="card-title">Total Patients</h5>
              <p className="card-text display-4">{dashboardStats.totalPatients}</p>
              <Link to="/doctor/patients" className="btn btn-light">Manage Patients</Link>
            </div>
          </div>
        </div>

        {/* Pending Requests Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-warning h-100">
            <div className="card-body">
              <h5 className="card-title">Pending Requests</h5>
              <p className="card-text display-4">{dashboardStats.pendingRequests}</p>
              <Link to="/doctor/requests" className="btn btn-light">Review Requests</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h3>Recent Patients</h3>
        {recentPatients.length > 0 ? (
          <ul className="list-group">
            {recentPatients.map(patient => (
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
