import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddPatient = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    date_of_birth: '',
    blood_group: '',
    allergies: '',
    emergency_contact_name: '',
    emergency_contact_phone: '',
    emergency_contact_relationship: '',
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.username) newErrors.username = 'Username is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email address is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        await axios.post('http://localhost:8000/api/admin/patients/add/', formData);
        alert('Patient added successfully!');
        navigate('/admin/patients'); // Redirect to patient list
      } catch (error) {
        console.error('Error adding patient:', error.response ? error.response.data : error.message);
        alert('Failed to add patient: ' + (error.response && error.response.data.email ? error.response.data.email[0] : 'Please check your input.'));
      }
    } else {
      alert('Please correct the errors in the form.');
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h2 className="text-center">Add New Patient</h2>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">Username</label>
                  <input type="text" className={`form-control ${errors.username ? 'is-invalid' : ''}`} id="username" name="username" value={formData.username} onChange={handleChange} />
                  {errors.username && <div className="invalid-feedback">{errors.username}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email address</label>
                  <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} id="email" name="email" value={formData.email} onChange={handleChange} />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input type="password" className={`form-control ${errors.password ? 'is-invalid' : ''}`} id="password" name="password" value={formData.password} onChange={handleChange} />
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">Phone (Optional)</label>
                  <input type="text" className="form-control" id="phone" name="phone" value={formData.phone} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label htmlFor="address" className="form-label">Address (Optional)</label>
                  <textarea className="form-control" id="address" name="address" rows="3" value={formData.address} onChange={handleChange}></textarea>
                </div>
                <div className="mb-3">
                  <label htmlFor="date_of_birth" className="form-label">Date of Birth (Optional)</label>
                  <input type="date" className="form-control" id="date_of_birth" name="date_of_birth" value={formData.date_of_birth} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label htmlFor="blood_group" className="form-label">Blood Group (Optional)</label>
                  <input type="text" className="form-control" id="blood_group" name="blood_group" value={formData.blood_group} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label htmlFor="allergies" className="form-label">Allergies (Optional)</label>
                  <textarea className="form-control" id="allergies" name="allergies" rows="3" value={formData.allergies} onChange={handleChange}></textarea>
                </div>
                <h5 className="mt-4">Emergency Contact (Optional)</h5>
                <div className="mb-3">
                  <label htmlFor="emergency_contact_name" className="form-label">Name</label>
                  <input type="text" className="form-control" id="emergency_contact_name" name="emergency_contact_name" value={formData.emergency_contact_name} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label htmlFor="emergency_contact_phone" className="form-label">Phone</label>
                  <input type="text" className="form-control" id="emergency_contact_phone" name="emergency_contact_phone" value={formData.emergency_contact_phone} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label htmlFor="emergency_contact_relationship" className="form-label">Relationship</label>
                  <input type="text" className="form-control" id="emergency_contact_relationship" name="emergency_contact_relationship" value={formData.emergency_contact_relationship} onChange={handleChange} />
                </div>
                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-primary">Add Patient</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPatient;
