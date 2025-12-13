import React, { useState } from 'react';

const RegistrationPage = () => {
  const [role, setRole] = useState('Patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let newErrors = {};
    if (!name) newErrors.name = 'Name is required';
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email address is invalid';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!address) newErrors.address = 'Address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Dummy registration logic
      console.log('Registration data:', { role, name, email, password, address });
      alert('Registration successful! (Dummy data)');
      // Clear form
      setRole('Patient');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setName('');
      setAddress('');
      setErrors({});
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
                    <option value="Patient">Patient</option>
                    <option value="Doctor">Doctor</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="nameInput" className="form-label">Full Name</label>
                  <input type="text" className={`form-control ${errors.name ? 'is-invalid' : ''}`} id="nameInput" value={name} onChange={(e) => setName(e.target.value)} />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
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
                <div className="mb-3">
                  <label htmlFor="addressInput" className="form-label">Address</label>
                  <textarea className={`form-control ${errors.address ? 'is-invalid' : ''}`} id="addressInput" rows="3" value={address} onChange={(e) => setAddress(e.target.value)}></textarea>
                  {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                </div>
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
