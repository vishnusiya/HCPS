import React, { useState } from 'react';

const PatientManagement = () => {
  // Dummy data for patients
  const [patients, setPatients] = useState([
    { id: 101, name: 'John Doe', email: 'john.doe@example.com', dob: '1990-05-15', phone: '555-0001' },
    { id: 102, name: 'Jane Smith', email: 'jane.smith@example.com', dob: '1985-11-22', phone: '555-0002' },
    { id: 103, name: 'Peter Jones', email: 'peter.j@example.com', dob: '2001-01-01', phone: '555-0003' },
  ]);

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete patient with ID: ${id}?`)) {
      setPatients(patients.filter(patient => patient.id !== id));
      alert(`Patient with ID ${id} deleted (dummy action).`);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Patient Management (Admin)</h2>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>List of Patients</h4>
        <button className="btn btn-primary">Add New Patient</button>
      </div>

      {patients.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Date of Birth</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map(patient => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.email}</td>
                  <td>{patient.dob}</td>
                  <td>{patient.phone}</td>
                  <td>
                    <button className="btn btn-sm btn-info me-2">View</button>
                    <button className="btn btn-sm btn-warning me-2">Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(patient.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="alert alert-info" role="alert">
          No patients found.
        </div>
      )}
    </div>
  );
};

export default PatientManagement;
