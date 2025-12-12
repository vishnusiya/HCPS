import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, Row, Col, Button, ListGroup, Badge, Alert } from 'react-bootstrap';
import { Calendar, Clock, FileMedical, Person, Heart, Activity } from 'react-bootstrap-icons';
import { SAMPLE_APPOINTMENTS } from '../../utils/constants';
import { formatDate, formatTime, getAppointmentStatusBadge } from '../../utils/helpers';

const PatientDashboard = () => {
  const [patientData, setPatientData] = useState({
    name: 'John Doe',
    age: 28,
    bloodGroup: 'O+',
    phone: '9876543210',
    address: '123 Main St, Delhi',
    weight: '70 kg',
    height: '175 cm',
    bloodPressure: '120/80',
    bmi: '22.9'
  });
  
  const [appointments, setAppointments] = useState(SAMPLE_APPOINTMENTS);
  const [loading, setLoading] = useState(false);

  const stats = {
    totalAppointments: 12,
    pendingAppointments: 2,
    completedAppointments: 10
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Welcome Section */}
      <div className="dashboard-header">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2>Welcome back, {patientData.name}!</h2>
            <p className="text-muted mb-0">
              Patient ID: <strong>#PAT001</strong>
            </p>
          </div>
          <Link to="/patient/book-appointment" className="btn btn-primary">
            <i className="fas fa-plus me-2"></i>
            Book New Appointment
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className="bg-primary text-white rounded-circle p-3 me-3">
                  <Calendar size={24} />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Total Appointments</h6>
                  <h3 className="stats-number">{stats.totalAppointments}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className="bg-warning text-white rounded-circle p-3 me-3">
                  <Clock size={24} />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Pending</h6>
                  <h3 className="stats-number">{stats.pendingAppointments}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className="bg-success text-white rounded-circle p-3 me-3">
                  <FileMedical size={24} />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Completed</h6>
                  <h3 className="stats-number">{stats.completedAppointments}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        {/* Left Column - Quick Info */}
        <Col md={4}>
          {/* Personal Info Card */}
          <Card className="mb-4">
            <Card.Header className="bg-info text-white">
              <h5 className="mb-0">
                <Person className="me-2" />
                Personal Information
              </h5>
            </Card.Header>
            <Card.Body>
              <ListGroup variant="flush">
                <ListGroup.Item className="d-flex justify-content-between">
                  <span>Age</span>
                  <strong>{patientData.age} years</strong>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between">
                  <span>Blood Group</span>
                  <Badge bg="danger">{patientData.bloodGroup}</Badge>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between">
                  <span>Phone</span>
                  <strong>{patientData.phone}</strong>
                </ListGroup.Item>
                <ListGroup.Item>
                  <span className="text-muted">Address</span>
                  <p className="mb-0">{patientData.address}</p>
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>

          {/* Quick Actions */}
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button variant="outline-primary" as={Link} to="/patient/book-appointment">
                  Book Appointment
                </Button>
                <Button variant="outline-success" as={Link} to="/patient/my-appointments">
                  My Appointments
                </Button>
                <Button variant="outline-info" as={Link} to="/patient/medical-history">
                  Medical History
                </Button>
                <Button variant="outline-warning" as={Link} to="/patient/organ-donation">
                  Organ Donation
                </Button>
              </div>
            </Card.Body>
          </Card>

          {/* Health Summary */}
          <Card>
            <Card.Header className="bg-success text-white">
              <h5 className="mb-0">
                <Activity className="me-2" />
                Health Summary
              </h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col className="text-center">
                  <div className="mb-3">
                    <h4>{patientData.weight}</h4>
                    <small className="text-muted">Weight</small>
                  </div>
                </Col>
                <Col className="text-center">
                  <div className="mb-3">
                    <h4>{patientData.height}</h4>
                    <small className="text-muted">Height</small>
                  </div>
                </Col>
              </Row>
              <Row>
                <Col className="text-center">
                  <div className="mb-3">
                    <h4>{patientData.bloodPressure}</h4>
                    <small className="text-muted">Blood Pressure</small>
                  </div>
                </Col>
                <Col className="text-center">
                  <div>
                    <h4>{patientData.bmi}</h4>
                    <small className="text-muted">BMI</small>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column - Upcoming Appointments */}
        <Col md={8}>
          <Card className="mb-4">
            <Card.Header className="bg-primary text-white">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <Clock className="me-2" />
                  Upcoming Appointments
                </h5>
                <Badge bg="light" text="dark">
                  {appointments.length} upcoming
                </Badge>
              </div>
            </Card.Header>
            <Card.Body>
              {appointments.length > 0 ? (
                <div className="custom-scroll">
                  {appointments.map((appointment) => {
                    const statusBadge = getAppointmentStatusBadge(appointment.status);
                    return (
                      <div key={appointment.id} className="appointment-item mb-3 p-3 border rounded">
                        <Row className="align-items-center">
                          <Col md={3}>
                            <div className="text-center">
                              <div className="text-primary fw-bold">
                                {formatDate(appointment.date)}
                              </div>
                              <div className="text-muted small">
                                {formatTime(appointment.time)}
                              </div>
                            </div>
                          </Col>
                          <Col md={5}>
                            <div>
                              <h6 className="mb-1">
                                {appointment.doctorName}
                              </h6>
                              <p className="text-muted small mb-1">
                                {appointment.specialization}
                              </p>
                              <p className="mb-0 text-truncate">
                                <small>Reason: {appointment.reason}</small>
                              </p>
                            </div>
                          </Col>
                          <Col md={2}>
                            <Badge bg={statusBadge.variant}>
                              {statusBadge.label}
                            </Badge>
                          </Col>
                          <Col md={2}>
                            <Button 
                              variant="outline-primary" 
                              size="sm"
                              as={Link}
                              to={`/patient/my-appointments`}
                            >
                              View
                            </Button>
                          </Col>
                        </Row>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="empty-state">
                  <Calendar size={48} className="empty-state-icon" />
                  <h5>No upcoming appointments</h5>
                  <p className="text-muted">Schedule your next appointment with a doctor</p>
                  <Link to="/patient/book-appointment" className="btn btn-primary">
                    Book Now
                  </Link>
                </div>
              )}
            </Card.Body>
          </Card>

          {/* Recent Medical History */}
          <Card>
            <Card.Header>
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <FileMedical className="me-2" />
                  Recent Medical History
                </h5>
                <Link to="/patient/medical-history" className="btn btn-link">
                  View All
                </Link>
              </div>
            </Card.Header>
            <Card.Body>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <div className="d-flex justify-content-between">
                    <div>
                      <h6 className="mb-1">Regular Checkup</h6>
                      <small className="text-muted">
                        {formatDate('2024-12-15')} • Dr. John Smith
                      </small>
                    </div>
                    <Badge bg="info">Consultation</Badge>
                  </div>
                </ListGroup.Item>
                <ListGroup.Item>
                  <div className="d-flex justify-content-between">
                    <div>
                      <h6 className="mb-1">Blood Test Results</h6>
                      <small className="text-muted">
                        {formatDate('2024-12-10')} • Dr. Sarah Jones
                      </small>
                    </div>
                    <Badge bg="success">Lab Report</Badge>
                  </div>
                </ListGroup.Item>
                <ListGroup.Item>
                  <div className="d-flex justify-content-between">
                    <div>
                      <h6 className="mb-1">Fever Treatment</h6>
                      <small className="text-muted">
                        {formatDate('2024-12-05')} • Dr. Michael Brown
                      </small>
                    </div>
                    <Badge bg="warning">Prescription</Badge>
                  </div>
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default PatientDashboard;