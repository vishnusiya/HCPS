import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Badge, Alert } from 'react-bootstrap';
import { Calendar, Clock, Person, FileMedical } from 'react-bootstrap-icons';
import { formatDate, formatTime, getAppointmentStatusBadge } from '../../utils/helpers';

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load appointments from localStorage for demo
    const savedAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointments(savedAppointments);
    setLoading(false);
  }, []);

  const handleCancel = (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      const updatedAppointments = appointments.map(apt => 
        apt.id === appointmentId ? { ...apt, status: 'cancelled' } : apt
      );
      setAppointments(updatedAppointments);
      localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    }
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
    <div className="my-appointments">
      <h2 className="mb-4">My Appointments</h2>
      
      {appointments.length === 0 ? (
        <Alert variant="info">
          <Calendar className="me-2" />
          You have no appointments yet. <a href="/patient/book-appointment">Book your first appointment</a>
        </Alert>
      ) : (
        <Card className="data-table">
          <Card.Header className="table-header">
            <h5 className="mb-0">All Appointments ({appointments.length})</h5>
          </Card.Header>
          <Card.Body>
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => {
                  const statusBadge = getAppointmentStatusBadge(appointment.status);
                  return (
                    <tr key={appointment.id}>
                      <td>
                        <div>
                          <strong>{formatDate(appointment.date)}</strong>
                          <div className="text-muted small">
                            <Clock size={12} className="me-1" />
                            {formatTime(appointment.time)}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Person className="me-2" size={16} />
                          {appointment.doctorName}
                        </div>
                      </td>
                      <td>{appointment.specialization}</td>
                      <td>{appointment.reason}</td>
                      <td>
                        <Badge bg={statusBadge.variant}>
                          {statusBadge.label}
                        </Badge>
                      </td>
                      <td>
                        <div className="table-actions">
                          <Button variant="outline-primary" size="sm">
                            View
                          </Button>
                          {appointment.status === 'pending' && (
                            <Button 
                              variant="outline-danger" 
                              size="sm"
                              onClick={() => handleCancel(appointment.id)}
                            >
                              Cancel
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default MyAppointments;