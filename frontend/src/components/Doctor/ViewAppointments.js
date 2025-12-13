import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axios';

const ViewAppointments = () => {
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const response = await axiosInstance.get('appointments/');
                setAppointments(response.data);
            } catch (error) {
                console.error('Failed to fetch appointments', error);
            }
        };
        fetchAppointments();
    }, []);

    return (
        <div className="container mt-5">
            <h2>My Appointments</h2>
            <table className="table">
                <thead>
                    <tr>
                        <th>Patient</th>
                        <th>Date</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {appointments.map(appointment => (
                        <tr key={appointment.id}>
                            <td>{appointment.patient.user.first_name} {appointment.patient.user.last_name}</td>
                            <td>{new Date(appointment.appointment_date).toLocaleString()}</td>
                            <td>{appointment.reason}</td>
                            <td>{appointment.status}</td>
                            <td>
                                <button className="btn btn-sm btn-primary">Update Status</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ViewAppointments;
