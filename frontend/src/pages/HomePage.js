import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="jumbotron text-center bg-light py-5">
        <div className="container">
          <h1 className="display-4">Your Health, Our Priority</h1>
          <p className="lead">
            Welcome to the Health Care Portal System (HCPS). We connect patients, doctors, and administrators
            to streamline healthcare management and improve patient outcomes.
          </p>
          <p>
            <Link to="/register" className="btn btn-primary btn-lg mx-2">Register Now</Link>
            <Link to="/login" className="btn btn-outline-secondary btn-lg mx-2">Login</Link>
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="container my-5">
        <h2 className="text-center mb-4">Key Features</h2>
        <div className="row text-center">
          <div className="col-md-4">
            <div className="card mb-4 shadow-sm">
              <div className="card-body">
                <h4 className="card-title">Patient Management</h4>
                <p className="card-text">Easily manage your appointments, medical history, and personal information.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card mb-4 shadow-sm">
              <div className="card-body">
                <h4 className="card-title">Doctor Collaboration</h4>
                <p className="card-text">Doctors can efficiently manage patient records, appointments, and provide care.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card mb-4 shadow-sm">
              <div className="card-body">
                <h4 className="card-title">Organ Donation</h4>
                <p className="card-text">Facilitating organ donation and search processes for critical needs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mx-auto text-center">
              <h2>About HCPS</h2>
              <p className="lead">
                HCPS is dedicated to providing a seamless and efficient healthcare experience for everyone.
                Our platform is designed with user-friendliness and data security in mind.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
