import React from 'react';
import { Link } from 'react-router-dom';

const PatientDashboard = () => {
    return (
        <div className="container mt-5">
            <h2>Patient Dashboard</h2>
            <div className="list-group">
                <Link to="/patient/book-appointment" className="list-group-item list-group-item-action">Book Appointment</Link>
                <Link to="/patient/medical-history" className="list-group-item list-group-item-action">View Medical History</Link>
                <Link to="/patient/organ-donation" className="list-group-item list-group-item-action">Organ Donation</Link>
                <Link to="/patient/feedback" className="list-group-item list-group-item-action">Give Feedback</Link>
            </div>
        </div>
    );
};

export default PatientDashboard;
