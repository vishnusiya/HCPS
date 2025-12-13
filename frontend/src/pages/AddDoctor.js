import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddDoctor = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    specialization: '',
    phone: '',
    address: '',
    license_number: '',
    bio: '',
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
    if (!formData.specialization) newErrors.specialization = 'Specialization is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        await axios.post('http://localhost:8000/api/admin/doctors/add/', formData);
        alert('Doctor added successfully!');
        navigate('/admin/doctors'); // Redirect to doctor list
      } catch (error) {
        console.error('Error adding doctor:', error.response ? error.response.data : error.message);
        alert('Failed to add doctor: ' + (error.response && error.response.data.email ? error.response.data.email[0] : 'Please check your input.'));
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
              <h2 className="text-center">Add New Doctor</h2>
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
                  <label htmlFor="specialization" className="form-label">Specialization</label>
                  <input type="text" className={`form-control ${errors.specialization ? 'is-invalid' : ''}`} id="specialization" name="specialization" value={formData.specialization} onChange={handleChange} />
                  {errors.specialization && <div className="invalid-feedback">{errors.specialization}</div>}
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
                  <label htmlFor="license_number" className="form-label">License Number (Optional)</label>
                  <input type="text" className="form-control" id="license_number" name="license_number" value={formData.license_number} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label htmlFor="bio" className="form-label">Biography (Optional)</label>
                  <textarea className="form-control" id="bio" name="bio" rows="5" value={formData.bio} onChange={handleChange}></textarea>
                </div>
                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-primary">Add Doctor</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddDoctor;
