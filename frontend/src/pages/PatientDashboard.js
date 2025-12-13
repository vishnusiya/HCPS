import React from 'react';
import { Link } from 'react-router-dom';

const PatientDashboard = () => {
  // Dummy data for demonstration
  const dashboardStats = {
    upcomingAppointments: 1,
    totalMedicalRecords: 12,
    unreadMessages: 2,
  };

  const nextAppointment = {
    date: '2025-12-20',
    time: '10:00 AM',
    doctor: 'Dr. Emily White',
    specialty: 'Pediatrics',
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Patient Dashboard</h2>

      <div className="row">
        {/* Upcoming Appointments Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-primary h-100">
            <div className="card-body">
              <h5 className="card-title">Upcoming Appointments</h5>
              <p className="card-text display-4">{dashboardStats.upcomingAppointments}</p>
              <Link to="/patient/appointments" className="btn btn-light">View Appointments</Link>
            </div>
          </div>
        </div>

        {/* Medical Records Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-success h-100">
            <div className="card-body">
              <h5 className="card-title">Total Medical Records</h5>
              <p className="card-text display-4">{dashboardStats.totalMedicalRecords}</p>
              <Link to="/patient/history" className="btn btn-light">View History</Link>
            </div>
          </div>
        </div>

        {/* Unread Messages Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-info h-100">
            <div className="card-body">
              <h5 className="card-title">Unread Messages</h5>
              <p className="card-text display-4">{dashboardStats.unreadMessages}</p>
              <Link to="/patient/messages" className="btn btn-light">View Messages</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h3>Your Next Appointment</h3>
        {nextAppointment ? (
          <div className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">{nextAppointment.date} at {nextAppointment.time}</h5>
              <p className="card-text">With: {nextAppointment.doctor} ({nextAppointment.specialty})</p>
              <button className="btn btn-outline-primary">Reschedule</button>
            </div>
          </div>
        ) : (
          <div className="alert alert-info" role="alert">
            No upcoming appointments.
          </div>
        )}
      </div>

      <div className="mt-4">
        <h3>Quick Actions</h3>
        <div className="list-group">
          <Link to="/patient/profile" className="list-group-item list-group-item-action">
            <i className="bi bi-person-circle me-2"></i> Update My Profile
          </Link>
          <Link to="/patient/history" className="list-group-item list-group-item-action">
            <i className="bi bi-journal-medical me-2"></i> View Medical History
          </Link>
          <Link to="/organ-donation" className="list-group-item list-group-item-action">
            <i className="bi bi-heart-fill me-2"></i> Organ Donation Portal
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
