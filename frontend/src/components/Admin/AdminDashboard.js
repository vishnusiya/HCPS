import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <div className="dashboard-grid">
        <div className="card">
          <h3>Manage Doctors</h3>
          <p>Add, edit, or remove doctors from the system</p>
          <Link to="/admin/doctors" className="nav-link">Go to Doctors</Link>
        </div>
        <div className="card">
          <h3>Manage Patients</h3>
          <p>View and manage patient accounts</p>
          <Link to="/admin/patients" className="nav-link">Go to Patients</Link>
        </div>
        <div className="card">
          <h3>View Appointments</h3>
          <p>Monitor all scheduled appointments</p>
          <Link to="/admin/appointments" className="nav-link">Go to Appointments</Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;