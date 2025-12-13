import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axios';

const ManagePatients = () => {
    const [patients, setPatients] = useState([]);

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const response = await axiosInstance.get('patients/');
                setPatients(response.data);
            } catch (error) {
                console.error('Failed to fetch patients', error);
            }
        };
        fetchPatients();
    }, []);

    return (
        <div className="container mt-5">
            <h2>Manage Patients</h2>
            <table className="table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Date of Birth</th>
                        <th>Blood Type</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {patients.map(patient => (
                        <tr key={patient.id}>
                            <td>{patient.user.first_name} {patient.user.last_name}</td>
                            <td>{patient.date_of_birth}</td>
                            <td>{patient.blood_type}</td>
                            <td>
                                <button className="btn btn-sm btn-primary">Edit</button>
                                <button className="btn btn-sm btn-danger ms-2">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ManagePatients;
