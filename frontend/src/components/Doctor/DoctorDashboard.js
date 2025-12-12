import React, { useState } from 'react';
import { Card, Row, Col, Button, ListGroup, Badge, ProgressBar } from 'react-bootstrap';
import { Calendar, Clock, Person, FileMedical, Activity, Bell } from 'react-bootstrap-icons';

const DoctorDashboard = () => {
  const [doctorData] = useState({
    name: 'Dr. John Smith',
    specialization: 'Cardiology',
    experience: '10 years',
    rating: 4.8,
    appointmentsToday: 8,
    totalPatients: 125,
    availableSlots: 12,
    earnings: 125000
  });

  const todayAppointments = [
    { id: 1, patient: 'John Doe', time: '10:00 AM', reason: 'Regular checkup', status: 'confirmed' },
    { id: 2, patient: 'Alice Smith', time: '11:30 AM', reason: 'BP monitoring', status: 'pending' },
    { id: 3, patient: 'Bob Johnson', time: '02:00 PM', reason: 'Follow-up', status: 'confirmed' },
    { id: 4, patient: 'Emma Wilson', time: '03:30 PM', reason: 'Consultation', status: 'confirmed' },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2>Welcome, {doctorData.name}</h2>
            <p className="text-muted mb-0">{doctorData.specialization} • {doctorData.experience} experience</p>
          </div>
          <div className="d-flex gap-2">
            <Button variant="outline-primary">
              <Bell className="me-2" />
              Notifications
            </Button>
            <Button variant="primary">
              <Calendar className="me-2" />
              Manage Schedule
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="stats-card">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className="bg-primary text-white rounded-circle p-3 me-3">
                  <Clock size={24} />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Today's Appointments</h6>
                  <h3 className="stats-number">{doctorData.appointmentsToday}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3}>
          <Card className="stats-card">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className="bg-success text-white rounded-circle p-3 me-3">
                  <Person size={24} />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Total Patients</h6>
                  <h3 className="stats-number">{doctorData.totalPatients}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3}>
          <Card className="stats-card">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className="bg-warning text-white rounded-circle p-3 me-3">
                  <Calendar size={24} />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Available Slots</h6>
                  <h3 className="stats-number">{doctorData.availableSlots}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3}>
          <Card className="stats-card">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className="bg-info text-white rounded-circle p-3 me-3">
                  <i className="fas fa-rupee-sign"></i>
                </div>
                <div>
                  <h6 className="text-muted mb-1">Monthly Earnings</h6>
                  <h3 className="stats-number">₹{doctorData.earnings.toLocaleString()}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={8}>
          {/* Today's Schedule */}
          <Card className="mb-4">
            <Card.Header className="bg-primary text-white">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <Clock className="me-2" />
                  Today's Schedule ({todayAppointments.length})
                </h5>
                <Badge bg="light" text="dark">
                  {new Date().toLocaleDateString()}
                </Badge>
              </div>
            </Card.Header>
            <Card.Body>
              <ListGroup variant="flush">
                {todayAppointments.map((appointment) => (
                  <ListGroup.Item key={appointment.id}>
                    <Row className="align-items-center">
                      <Col md={2}>
                        <Badge bg={appointment.status === 'confirmed' ? 'success' : 'warning'}>
                          {appointment.time}
                        </Badge>
                      </Col>
                      <Col md={4}>
                        <div className="d-flex align-items-center">
                          <Person className="me-2" />
                          <div>
                            <strong>{appointment.patient}</strong>
                            <div className="text-muted small">
                              Reason: {appointment.reason}
                            </div>
                          </div>
                        </div>
                      </Col>
                      <Col md={3}>
                        <ProgressBar 
                          now={appointment.status === 'confirmed' ? 100 : 50} 
                          variant={appointment.status === 'confirmed' ? 'success' : 'warning'}
                          label={appointment.status}
                        />
                      </Col>
                      <Col md={3} className="text-end">
                        <Button variant="outline-primary" size="sm">
                          View Details
                        </Button>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>

          {/* Upcoming Appointments */}
          <Card>
            <Card.Header>
              <h5 className="mb-0">Upcoming Appointments (Next 7 Days)</h5>
            </Card.Header>
            <Card.Body>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Patient</th>
                    <th>Type</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Dec 21, 2024</td>
                    <td>10:00 AM</td>
                    <td>John Doe</td>
                    <td>Follow-up</td>
                    <td><Badge bg="info">Confirmed</Badge></td>
                  </tr>
                  <tr>
                    <td>Dec 21, 2024</td>
                    <td>02:30 PM</td>
                    <td>Alice Smith</td>
                    <td>Consultation</td>
                    <td><Badge bg="warning">Pending</Badge></td>
                  </tr>
                  <tr>
                    <td>Dec 22, 2024</td>
                    <td>11:00 AM</td>
                    <td>Bob Johnson</td>
                    <td>Surgery</td>
                    <td><Badge bg="success">Scheduled</Badge></td>
                  </tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          {/* Quick Actions */}
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button variant="outline-primary">
                  View All Appointments
                </Button>
                <Button variant="outline-success">
                  Patient History
                </Button>
                <Button variant="outline-info">
                  Write Prescription
                </Button>
                <Button variant="outline-warning">
                  Update Schedule
                </Button>
                <Button variant="outline-secondary">
                  View Reports
                </Button>
              </div>
            </Card.Body>
          </Card>

          {/* Patient Stats */}
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Patient Statistics</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <h6>New Patients This Month</h6>
                <ProgressBar now={75} label="75%" variant="success" />
              </div>
              <div className="mb-3">
                <h6>Follow-up Rate</h6>
                <ProgressBar now={85} label="85%" variant="info" />
              </div>
              <div>
                <h6>Satisfaction Rate</h6>
                <ProgressBar now={92} label="92%" variant="warning" />
              </div>
            </Card.Body>
          </Card>

          {/* Notifications */}
          <Card>
            <Card.Header className="bg-warning">
              <h5 className="mb-0">
                <Bell className="me-2" />
                Recent Notifications
              </h5>
            </Card.Header>
            <Card.Body>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <div className="d-flex">
                    <div className="me-3">
                      <div className="bg-primary text-white rounded-circle p-1">
                        <i className="fas fa-calendar"></i>
                      </div>
                    </div>
                    <div>
                      <small className="text-muted">10 mins ago</small>
                      <p className="mb-0">New appointment booked for tomorrow</p>
                    </div>
                  </div>
                </ListGroup.Item>
                <ListGroup.Item>
                  <div className="d-flex">
                    <div className="me-3">
                      <div className="bg-success text-white rounded-circle p-1">
                        <i className="fas fa-user"></i>
                      </div>
                    </div>
                    <div>
                      <small className="text-muted">1 hour ago</small>
                      <p className="mb-0">Patient report ready for review</p>
                    </div>
                  </div>
                </ListGroup.Item>
                <ListGroup.Item>
                  <div className="d-flex">
                    <div className="me-3">
                      <div className="bg-info text-white rounded-circle p-1">
                        <i className="fas fa-prescription"></i>
                      </div>
                    </div>
                    <div>
                      <small className="text-muted">2 hours ago</small>
                      <p className="mb-0">Prescription renewal requested</p>
                    </div>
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

export default DoctorDashboard;