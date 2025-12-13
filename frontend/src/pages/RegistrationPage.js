import React from 'react';

const RegistrationPage = () => {
  return (
    <div className="container mt-4">
      <h2>Registration</h2>
      <form>
        <div className="mb-3">
          <label htmlFor="roleSelect" className="form-label">Register as:</label>
          <select className="form-select" id="roleSelect">
            <option>Patient</option>
            <option>Doctor</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
          <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
          <input type="password" className="form-control" id="exampleInputPassword1" />
        </div>
        <button type="submit" className="btn btn-primary">Register</button>
      </form>
    </div>
  );
};

export default RegistrationPage;
