import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const PatientDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    upcoming_appointments: 0,
    total_medical_records: 0,
    unread_messages: 0,
    next_appointment: null,
    patient_name: 'Patient',
    patient_email: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // For now, no authentication token is sent. This will be added with JWT.
        const response = await axios.get('http://localhost:8000/api/patients/dashboard/');
        setDashboardData(response.data);
      } catch (err) {
        setError(err);
        console.error("Error fetching patient dashboard data:", err);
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
    return <div className="container mt-4 alert alert-danger">Error: {error.message}. Please ensure you are logged in and have a patient profile.</div>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Welcome, {dashboardData.patient_name}!</h2>

      <div className="row">
        {/* Upcoming Appointments Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-primary h-100">
            <div className="card-body">
              <h5 className="card-title">Upcoming Appointments</h5>
              <p className="card-text display-4">{dashboardData.upcoming_appointments}</p>
              <Link to="/patient/appointments" className="btn btn-light">View Appointments</Link>
            </div>
          </div>
        </div>

        {/* Medical Records Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-success h-100">
            <div className="card-body">
              <h5 className="card-title">Total Medical Records</h5>
              <p className="card-text display-4">{dashboardData.total_medical_records}</p>
              <Link to="/patient/history" className="btn btn-light">View History</Link>
            </div>
          </div>
        </div>

        {/* Unread Messages Card */}
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-info h-100">
            <div className="card-body">
              <h5 className="card-title">Unread Messages</h5>
              <p className="card-text display-4">{dashboardData.unread_messages}</p>
              <Link to="/patient/messages" className="btn btn-light">View Messages</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h3>Your Next Appointment</h3>
        {dashboardData.next_appointment ? (
          <div className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">{dashboardData.next_appointment.date} at {dashboardData.next_appointment.time}</h5>
              <p className="card-text">With: {dashboardData.next_appointment.doctor_name} ({dashboardData.next_appointment.doctor_specialty})</p>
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
