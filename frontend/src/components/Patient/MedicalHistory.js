import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axios';

const MedicalHistory = () => {
    const [records, setRecords] = useState([]);

    useEffect(() => {
        const fetchRecords = async () => {
            try {
                const response = await axiosInstance.get('medical-records/');
                setRecords(response.data);
            } catch (error) {
                console.error('Failed to fetch medical records', error);
            }
        };
        fetchRecords();
    }, []);

    return (
        <div className="container mt-5">
            <h2>My Medical History</h2>
            {records.map(record => (
                <div className="card mb-3" key={record.id}>
                    <div className="card-header">
                        Visit on {new Date(record.visit_date).toLocaleDateString()} with Dr. {record.doctor.user.first_name} {record.doctor.user.last_name}
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">Diagnosis</h5>
                        <p className="card-text">{record.diagnosis}</p>
                        <h5 className="card-title">Prescription</h5>
                        <p className="card-text">{record.prescription}</p>
                        {record.notes && (
                            <>
                                <h5 className="card-title">Notes</h5>
                                <p className="card-text">{record.notes}</p>
                            </>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MedicalHistory;
