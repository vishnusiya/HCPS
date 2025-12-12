import React, { useState } from 'react';
import { Table, Button, Form, Card, InputGroup, Badge } from 'react-bootstrap';
import { Search, Eye, FileMedical, Filter } from 'react-bootstrap-icons';

const ManagePatients = () => {
  const [patients, setPatients] = useState([
    { id: 1, name: 'John Doe', age: 28, bloodGroup: 'O+', phone: '9876543210', email: 'john@email.com', lastVisit: '2024-12-15' },
    { id: 2, name: 'Alice Smith', age: 35, bloodGroup: 'A+', phone: '9876543211', email: 'alice@email.com', lastVisit: '2024-12-10' },
    { id: 3, name: 'Bob Johnson', age: 42, bloodGroup: 'B+', phone: '9876543212', email: 'bob@email.com', lastVisit: '2024-12-05' },
    { id: 4, name: 'Emma Wilson', age: 29, bloodGroup: 'AB+', phone: '9876543213', email: 'emma@email.com', lastVisit: '2024-11-28' },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  );

  return (
    <div className="manage-patients">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Patients</h2>
        <Button variant="primary">
          <i className="fas fa-download me-2"></i>
          Export Data
        </Button>
      </div>

      <Card className="mb-4">
        <Card.Body>
          <InputGroup className="mb-3">
            <InputGroup.Text>
              <Search />
            </InputGroup.Text>
            <Form.Control
              placeholder="Search patients by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="outline-secondary">
              <Filter />
            </Button>
          </InputGroup>
        </Card.Body>
      </Card>

      <Card className="data-table">
        <Card.Header className="table-header">
          <h5 className="mb-0">Patients List ({filteredPatients.length})</h5>
        </Card.Header>
        <Card.Body>
          <Table responsive hover>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Blood Group</th>
                <th>Contact</th>
                <th>Last Visit</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>#PAT{patient.id}</td>
                  <td>
                    <strong>{patient.name}</strong>
                    <div className="text-muted small">{patient.email}</div>
                  </td>
                  <td>{patient.age} years</td>
                  <td>
                    <Badge bg="danger">{patient.bloodGroup}</Badge>
                  </td>
                  <td>{patient.phone}</td>
                  <td>{new Date(patient.lastVisit).toLocaleDateString()}</td>
                  <td>
                    <div className="table-actions">
                      <Button variant="outline-info" size="sm">
                        <Eye />
                      </Button>
                      <Button variant="outline-primary" size="sm">
                        <FileMedical />
                      </Button>
                      <Button variant="outline-secondary" size="sm">
                        <i className="fas fa-edit"></i>
                      </Button>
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
          <h5 className="mb-0">Patient Statistics</h5>
        </Card.Header>
        <Card.Body>
          <div className="row text-center">
            <div className="col-md-3">
              <div className="p-3">
                <h3 className="text-primary">{patients.length}</h3>
                <p className="text-muted mb-0">Total Patients</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3">
                <h3 className="text-success">4</h3>
                <p className="text-muted mb-0">New This Month</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3">
                <h3 className="text-warning">18</h3>
                <p className="text-muted mb-0">Appointments This Week</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3">
                <h3 className="text-info">7</h3>
                <p className="text-muted mb-0">Organ Donors</p>
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ManagePatients;