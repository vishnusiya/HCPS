import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PatientManagementDoctor = () => {
  // Dummy data for patients assigned to this doctor
  const [patients, setPatients] = useState([
    { id: 101, name: 'John Doe', email: 'john.doe@example.com', lastVisit: '2025-12-10', condition: 'Hypertension' },
    { id: 104, name: 'Sarah Connor', email: 'sarah.c@example.com', lastVisit: '2025-12-05', condition: 'Diabetes Type 2' },
    { id: 105, name: 'Mike Ross', email: 'mike.r@example.com', lastVisit: '2025-11-28', condition: 'Asthma' },
  ]);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Patient Management (Doctor)</h2>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>My Patients</h4>
        <button className="btn btn-primary">Add New Patient</button> {/* Dummy button */}
      </div>

      {patients.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Last Visit</th>
                <th>Condition</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map(patient => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.email}</td>
                  <td>{patient.lastVisit}</td>
                  <td>{patient.condition}</td>
                  <td>
                    <Link to={`/doctor/history/${patient.id}`} className="btn btn-sm btn-info me-2">View History</Link>
                    <button className="btn btn-sm btn-warning">Edit Record</button> {/* Dummy button */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="alert alert-info" role="alert">
          No patients assigned to you yet.
        </div>
      )}
    </div>
  );
};

export default PatientManagementDoctor;
