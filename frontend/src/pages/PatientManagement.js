import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Import Link

const PatientManagement = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/admin/patients/');
        // Map backend data to match frontend's expected structure
        const fetchedPatients = response.data.map(pat => ({
          id: pat.user, // Assuming user ID is the primary key for PatientProfile
          name: pat.username,
          email: pat.email,
          dob: pat.date_of_birth,
          phone: pat.phone,
        }));
        setPatients(fetchedPatients);
      } catch (err) {
        setError(err);
        console.error("Error fetching patients:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete patient with ID: ${id}?`)) {
      // Dummy delete action for now, will integrate with backend DELETE API later
      setPatients(patients.filter(patient => patient.id !== id));
      alert(`Patient with ID ${id} deleted (dummy action).`);
    }
  };

  if (loading) {
    return <div className="container mt-4 text-center">Loading patients...</div>;
  }

  if (error) {
    return <div className="container mt-4 alert alert-danger">Error: {error.message}. Please ensure you are logged in as an admin.</div>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Patient Management (Admin)</h2>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>List of Patients</h4>
        <Link to="/admin/patients/add" className="btn btn-primary">Add New Patient</Link> {/* Changed to Link */}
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
                  <td>{patient.dob || 'N/A'}</td> {/* Handle potential null dob */}
                  <td>{patient.phone || 'N/A'}</td> {/* Handle potential null phone */}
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
