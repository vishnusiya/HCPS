import React from 'react';
import { Link } from 'react-router-dom';

const DoctorDashboard = () => {
    return (
        <div className="container mt-5">
            <h2>Doctor Dashboard</h2>
            <div className="list-group">
                <Link to="/doctor/appointments" className="list-group-item list-group-item-action">View Appointments</Link>
            </div>
        </div>
    );
};

export default DoctorDashboard;
