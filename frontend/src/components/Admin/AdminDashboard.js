import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    return (
        <div className="container mt-5">
            <h2>Admin Dashboard</h2>
            <div className="list-group">
                <Link to="/admin/doctors" className="list-group-item list-group-item-action">Manage Doctors</Link>
                <Link to="/admin/patients" className="list-group-item list-group-item-action">Manage Patients</Link>
            </div>
        </div>
    );
};

export default AdminDashboard;
