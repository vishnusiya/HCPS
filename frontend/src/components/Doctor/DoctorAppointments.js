import React, { useState } from 'react';
import { Table, Button, Card, Badge, Tabs, Tab } from 'react-bootstrap';
import { Calendar, Clock, Person, FileMedical } from 'react-bootstrap-icons';

const DoctorAppointments = () => {
  const [appointments] = useState([
    { id: 1, patient: 'John Doe', date: '2024-12-20', time: '10:00 AM', type: 'consultation', status: 'confirmed', notes: 'Regular checkup' },
    { id: 2, patient: 'Alice Smith', date: '2024-12-20', time: '11:30 AM', type: 'follow-up', status: 'pending', notes: 'BP monitoring' },
    { id: 3, patient: 'Bob Johnson', date: '2024-12-21', time: '02:00 PM', type: 'emergency', status: 'confirmed', notes: 'Chest pain' },
    { id: 4, patient: 'Emma Wilson', date: '2024-12-22', time: '03:30 PM', type: 'consultation', status: 'cancelled', notes: 'Rescheduled' },
  ]);

  const getStatusBadge = (status) => {
    const variants = {
      pending: 'warning',
      confirmed: 'info',
      completed: 'success',
      cancelled: 'danger'
    };
    return <Badge bg={variants[status]}>{status}</Badge>;
  };

  return (
    <div className="doctor-appointments">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Appointments</h2>
        <Button variant="primary">
          <Calendar className="me-2" />
          View Calendar
        </Button>
      </div>

      <Tabs defaultActiveKey="upcoming" className="mb-4">
        <Tab eventKey="upcoming" title="Upcoming">
          <Card>
            <Card.Body>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Date & Time</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Notes</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.filter(a => a.status !== 'cancelled').map((appointment) => (
                    <tr key={appointment.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <Person className="me-2" />
                          <strong>{appointment.patient}</strong>
                        </div>
                      </td>
                      <td>
                        <div>
                          <Calendar size={14} className="me-1" />
                          {new Date(appointment.date).toLocaleDateString()}
                        </div>
                        <div className="text-muted small">
                          <Clock size={12} className="me-1" />
                          {appointment.time}
                        </div>
                      </td>
                      <td>
                        <Badge bg={
                          appointment.type === 'emergency' ? 'danger' :
                          appointment.type === 'consultation' ? 'primary' : 'success'
                        }>
                          {appointment.type}
                        </Badge>
                      </td>
                      <td>{getStatusBadge(appointment.status)}</td>
                      <td>{appointment.notes}</td>
                      <td>
                        <div className="table-actions">
                          <Button variant="outline-primary" size="sm">
                            View
                          </Button>
                          <Button variant="outline-success" size="sm">
                            Start
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Tab>
        
        <Tab eventKey="completed" title="Completed">
          <Card>
            <Card.Body>
              <div className="text-center py-5">
                <FileMedical size={48} className="text-muted mb-3" />
                <h5>No completed appointments</h5>
                <p className="text-muted">Completed appointments will appear here</p>
              </div>
            </Card.Body>
          </Card>
        </Tab>
        
        <Tab eventKey="cancelled" title="Cancelled">
          <Card>
            <Card.Body>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Date</th>
                    <th>Reason</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.filter(a => a.status === 'cancelled').map((appointment) => (
                    <tr key={appointment.id}>
                      <td>{appointment.patient}</td>
                      <td>{new Date(appointment.date).toLocaleDateString()}</td>
                      <td>{appointment.notes}</td>
                      <td><Badge bg="danger">Cancelled</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>

      <Card>
        <Card.Header>
          <h5 className="mb-0">Appointment Statistics</h5>
        </Card.Header>
        <Card.Body>
          <div className="row text-center">
            <div className="col-md-3">
              <div className="p-3 border-end">
                <h3 className="text-primary">8</h3>
                <p className="text-muted mb-0">Today</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3 border-end">
                <h3 className="text-success">42</h3>
                <p className="text-muted mb-0">This Week</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3 border-end">
                <h3 className="text-warning">168</h3>
                <p className="text-muted mb-0">This Month</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3">
                <h3 className="text-info">92%</h3>
                <p className="text-muted mb-0">Satisfaction Rate</p>
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default DoctorAppointments;