import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>
      <p>Welcome to the Admin Dashboard. Here you can manage doctors, patients, and view feedback.</p>
      <ul>
        <li><a href="/admin/doctors">Doctor Management</a></li>
        <li><a href="/admin/patients">Patient Management</a></li>
        <li><a href="/admin/feedback">Feedback Listing</a></li>
      </ul>
    </div>
  );
};

export default AdminDashboard;
