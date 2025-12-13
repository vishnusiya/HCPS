import React from 'react';

const PatientDashboard = () => {
  return (
    <div className="container mt-4">
      <h2>Patient Dashboard</h2>
      <p>Welcome to your Patient Dashboard. Here you can view your profile and medical history.</p>
      <ul>
        <li><a href="/patient/profile">Profile</a></li>
        <li><a href="/patient/history">Patient History</a></li>
      </ul>
    </div>
  );
};

export default PatientDashboard;
