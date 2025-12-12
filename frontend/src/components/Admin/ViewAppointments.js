import React, { useState } from 'react';
import { Table, Button, Form, Card, Badge, Dropdown } from 'react-bootstrap';
import { Calendar, Clock, Filter, Download } from 'react-bootstrap-icons';

const ViewAppointments = () => {
  const [appointments, setAppointments] = useState([
    { id: 1, patient: 'John Doe', doctor: 'Dr. John Smith', date: '2024-12-20', time: '10:00 AM', status: 'confirmed', type: 'consultation' },
    { id: 2, patient: 'Alice Smith', doctor: 'Dr. Sarah Jones', date: '2024-12-20', time: '11:30 AM', status: 'pending', type: 'follow-up' },
    { id: 3, patient: 'Bob Johnson', doctor: 'Dr. Michael Brown', date: '2024-12-21', time: '02:00 PM', status: 'completed', type: 'surgery' },
    { id: 4, patient: 'Emma Wilson', doctor: 'Dr. Emily Davis', date: '2024-12-22', time: '03:30 PM', status: 'cancelled', type: 'consultation' },
  ]);
  
  const [filter, setFilter] = useState('all');

  const filteredAppointments = filter === 'all' 
    ? appointments 
    : appointments.filter(apt => apt.status === filter);

  const getStatusBadge = (status) => {
    const variants = {
      pending: 'warning',
      confirmed: 'info',
      completed: 'success',
      cancelled: 'danger'
    };
    return <Badge bg={variants[status]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
  };

  const getTypeBadge = (type) => {
    const variants = {
      consultation: 'primary',
      'follow-up': 'success',
      surgery: 'danger',
      emergency: 'warning'
    };
    return <Badge bg={variants[type] || 'secondary'}>{type}</Badge>;
  };

  return (
    <div className="view-appointments">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>View Appointments</h2>
        <div className="d-flex gap-2">
          <Button variant="outline-primary">
            <Download className="me-2" />
            Export
          </Button>
          <Button variant="primary">
            <Calendar className="me-2" />
            Calendar View
          </Button>
        </div>
      </div>

      <Card className="mb-4">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex gap-2">
              <Button 
                variant={filter === 'all' ? 'primary' : 'outline-primary'}
                onClick={() => setFilter('all')}
              >
                All
              </Button>
              <Button 
                variant={filter === 'pending' ? 'warning' : 'outline-warning'}
                onClick={() => setFilter('pending')}
              >
                Pending
              </Button>
              <Button 
                variant={filter === 'confirmed' ? 'info' : 'outline-info'}
                onClick={() => setFilter('confirmed')}
              >
                Confirmed
              </Button>
              <Button 
                variant={filter === 'completed' ? 'success' : 'outline-success'}
                onClick={() => setFilter('completed')}
              >
                Completed
              </Button>
              <Button 
                variant={filter === 'cancelled' ? 'danger' : 'outline-danger'}
                onClick={() => setFilter('cancelled')}
              >
                Cancelled
              </Button>
            </div>
            
            <Dropdown>
              <Dropdown.Toggle variant="outline-secondary">
                <Filter className="me-2" />
                Filters
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item>Today</Dropdown.Item>
                <Dropdown.Item>This Week</Dropdown.Item>
                <Dropdown.Item>This Month</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item>By Doctor</Dropdown.Item>
                <Dropdown.Item>By Department</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Card.Body>
      </Card>

      <Card className="data-table">
        <Card.Header className="table-header">
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0">
              Appointments ({filteredAppointments.length})
            </h5>
            <span className="text-white">
              Showing: {filter === 'all' ? 'All' : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </span>
          </div>
        </Card.Header>
        <Card.Body>
          <Table responsive hover>
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date & Time</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>#APT{appointment.id}</td>
                  <td>
                    <strong>{appointment.patient}</strong>
                  </td>
                  <td>{appointment.doctor}</td>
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
                  <td>{getTypeBadge(appointment.type)}</td>
                  <td>{getStatusBadge(appointment.status)}</td>
                  <td>
                    <div className="table-actions">
                      <Button variant="outline-info" size="sm">
                        View
                      </Button>
                      <Button variant="outline-primary" size="sm">
                        Edit
                      </Button>
                      {appointment.status === 'pending' && (
                        <Button variant="outline-success" size="sm">
                          Confirm
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Card className="mt-4">
        <Card.Header>
          <h5 className="mb-0">Appointment Statistics</h5>
        </Card.Header>
        <Card.Body>
          <div className="row text-center">
            <div className="col-md-2">
              <div className="p-2">
                <h4 className="text-primary">
                  {appointments.filter(a => a.status === 'confirmed').length}
                </h4>
                <p className="text-muted mb-0">Confirmed</p>
              </div>
            </div>
            <div className="col-md-2">
              <div className="p-2">
                <h4 className="text-warning">
                  {appointments.filter(a => a.status === 'pending').length}
                </h4>
                <p className="text-muted mb-0">Pending</p>
              </div>
            </div>
            <div className="col-md-2">
              <div className="p-2">
                <h4 className="text-success">
                  {appointments.filter(a => a.status === 'completed').length}
                </h4>
                <p className="text-muted mb-0">Completed</p>
              </div>
            </div>
            <div className="col-md-2">
              <div className="p-2">
                <h4 className="text-danger">
                  {appointments.filter(a => a.status === 'cancelled').length}
                </h4>
                <p className="text-muted mb-0">Cancelled</p>
              </div>
            </div>
            <div className="col-md-2">
              <div className="p-2">
                <h4 className="text-info">12</h4>
                <p className="text-muted mb-0">Today</p>
              </div>
            </div>
            <div className="col-md-2">
              <div className="p-2">
                <h4 className="text-secondary">48</h4>
                <p className="text-muted mb-0">This Week</p>
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ViewAppointments;