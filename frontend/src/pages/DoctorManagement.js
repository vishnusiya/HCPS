import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Import Link

const DoctorManagement = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/admin/doctors/');
        // Map backend data to match frontend's expected structure
        const fetchedDoctors = response.data.map(doc => ({
          id: doc.user, // Assuming user ID is the primary key for DoctorProfile
          name: doc.username,
          email: doc.email,
          specialty: doc.specialization,
          phone: doc.phone,
        }));
        setDoctors(fetchedDoctors);
      } catch (err) {
        setError(err);
        console.error("Error fetching doctors:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete doctor with ID: ${id}?`)) {
      // Dummy delete action for now, will integrate with backend DELETE API later
      setDoctors(doctors.filter(doctor => doctor.id !== id));
      alert(`Doctor with ID ${id} deleted (dummy action).`);
    }
  };

  if (loading) {
    return <div className="container mt-4 text-center">Loading doctors...</div>;
  }

  if (error) {
    return <div className="container mt-4 alert alert-danger">Error: {error.message}. Please ensure you are logged in as an admin.</div>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Doctor Management (Admin)</h2>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>List of Doctors</h4>
        <Link to="/admin/doctors/add" className="btn btn-primary">Add New Doctor</Link> {/* Changed to Link */}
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
