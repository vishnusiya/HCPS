import React from 'react';

const DoctorDashboard = () => {
  return (
    <div className="container mt-4">
      <h2>Doctor Dashboard</h2>
      <p>Welcome to the Doctor Dashboard. Here you can manage your profile and patient records.</p>
      <ul>
        <li><a href="/doctor/profile">Doctor Profile</a></li>
        <li><a href="/doctor/patients">Patient Management</a></li>
        <li><a href="/doctor/history">Patient History</a></li>
      </ul>
    </div>
  );
};

export default DoctorDashboard;
