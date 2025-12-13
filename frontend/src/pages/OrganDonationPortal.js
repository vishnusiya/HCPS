import React from 'react';
import { Link } from 'react-router-dom';

const OrganDonationPortal = () => {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">Organ Donation Portal</h2>

      <div className="alert alert-info" role="alert">
        <h4 className="alert-heading">Welcome to the Organ Donation Portal!</h4>
        <p>This portal facilitates the noble act of organ donation and helps in finding suitable matches for recipients in need. Your participation can save lives.</p>
        <hr />
        <p className="mb-0">Explore the options below to get started.</p>
      </div>

      <div className="row mt-4">
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Search for Organs</h5>
              <p className="card-text">If you are a medical professional or an authorized user, you can search for available organs for transplantation.</p>
              <Link to="/organ-search" className="btn btn-primary">Start Organ Search</Link>
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Become a Donor</h5>
              <p className="card-text">Learn more about becoming an organ donor and register your intent to save lives.</p>
              <Link to="/register-donor" className="btn btn-outline-success">Register as Donor (Dummy)</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h3>Important Information</h3>
        <ul className="list-group">
          <li className="list-group-item">Organ donation is a selfless act that can save up to 8 lives.</li>
          <li className="list-group-item">All major religions support organ donation.</li>
          <li className="list-group-item">Medical professionals always prioritize saving the donor's life before considering donation.</li>
        </ul>
      </div>
    </div>
  );
};

export default OrganDonationPortal;
