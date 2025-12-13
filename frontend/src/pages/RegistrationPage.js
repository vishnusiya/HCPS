import React, { useState } from 'react';
import axios from 'axios'; // Import axios
import { useNavigate } from 'react-router-dom'; // Import useNavigate

const RegistrationPage = () => {
  const [role, setRole] = useState('PATIENT'); // Changed default to 'PATIENT' to match backend choices
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState(''); // Changed 'name' to 'username' to match backend User model
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate(); // Initialize useNavigate

  const validateForm = () => {
    let newErrors = {};
    if (!username) newErrors.username = 'Username is required'; // Changed 'name' to 'username'
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email address is invalid';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    // Address is optional for Doctor, but required for Patient for now
    if (role === 'PATIENT' && !address) newErrors.address = 'Address is required for patients';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        const response = await axios.post('http://localhost:8000/api/accounts/register/', {
          username: username, // Use username
          email: email,
          password: password,
          role: role,
          // For now, address is not directly sent to User model, but to profile.
          // This will be handled in a more sophisticated way later if needed.
          // For now, the backend creates an empty profile.
        });
        console.log('Registration successful:', response.data);
        alert('Registration successful! Please log in.');
        // Redirect to login page after successful registration
        navigate('/login');
        // Clear form
        setRole('PATIENT');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setUsername('');
        setAddress('');
        setErrors({});
      } catch (error) {
        console.error('Registration failed:', error.response ? error.response.data : error.message);
        alert('Registration failed: ' + (error.response && error.response.data.email ? error.response.data.email[0] : 'Please check your input.'));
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
              <h2 className="text-center">Register for HCPS</h2>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="roleSelect" className="form-label">Register as:</label>
                  <select className="form-select" id="roleSelect" value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="PATIENT">Patient</option>
                    <option value="DOCTOR">Doctor</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="usernameInput" className="form-label">Username</label> {/* Changed to Username */}
                  <input type="text" className={`form-control ${errors.username ? 'is-invalid' : ''}`} id="usernameInput" value={username} onChange={(e) => setUsername(e.target.value)} />
                  {errors.username && <div className="invalid-feedback">{errors.username}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="emailInput" className="form-label">Email address</label>
                  <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} id="emailInput" aria-describedby="emailHelp" value={email} onChange={(e) => setEmail(e.target.value)} />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="passwordInput" className="form-label">Password</label>
                  <input type="password" className={`form-control ${errors.password ? 'is-invalid' : ''}`} id="passwordInput" value={password} onChange={(e) => setPassword(e.target.value)} />
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="confirmPasswordInput" className="form-label">Confirm Password</label>
                  <input type="password" className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`} id="confirmPasswordInput" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                  {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                </div>
                {/* Address field is now conditionally rendered and handled for PatientProfile */}
                {role === 'PATIENT' && (
                  <div className="mb-3">
                    <label htmlFor="addressInput" className="form-label">Address</label>
                    <textarea className={`form-control ${errors.address ? 'is-invalid' : ''}`} id="addressInput" rows="3" value={address} onChange={(e) => setAddress(e.target.value)}></textarea>
                    {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                  </div>
                )}
                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-primary">Register</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPage;
