import React, { useState } from 'react';

const DoctorManagement = () => {
  // Dummy data for doctors
  const [doctors, setDoctors] = useState([
    { id: 1, name: 'Dr. Alice Smith', email: 'alice.smith@hcps.com', specialty: 'Cardiology', phone: '555-1111' },
    { id: 2, name: 'Dr. Bob Johnson', email: 'bob.j@hcps.com', specialty: 'Pediatrics', phone: '555-2222' },
    { id: 3, name: 'Dr. Carol White', email: 'carol.w@hcps.com', specialty: 'Dermatology', phone: '555-3333' },
  ]);

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete doctor with ID: ${id}?`)) {
      setDoctors(doctors.filter(doctor => doctor.id !== id));
      alert(`Doctor with ID ${id} deleted (dummy action).`);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Doctor Management (Admin)</h2>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>List of Doctors</h4>
        <button className="btn btn-primary">Add New Doctor</button>
      </div>

      {doctors.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Specialty</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map(doctor => (
                <tr key={doctor.id}>
                  <td>{doctor.id}</td>
                  <td>{doctor.name}</td>
                  <td>{doctor.email}</td>
                  <td>{doctor.specialty}</td>
                  <td>{doctor.phone}</td>
                  <td>
                    <button className="btn btn-sm btn-info me-2">View</button>
                    <button className="btn btn-sm btn-warning me-2">Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(doctor.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="alert alert-info" role="alert">
          No doctors found.
        </div>
      )}
    </div>
  );
};

export default DoctorManagement;
