import React, { useState } from 'react';
import { Table, Button, Form, Card, InputGroup, Badge, Modal } from 'react-bootstrap';
import { Search, Plus, Pencil, Trash, Eye, Filter } from 'react-bootstrap-icons';

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState([
    { id: 1, name: 'Dr. John Smith', specialization: 'Cardiology', email: 'john@hcps.com', phone: '9876543210', status: 'active', experience: 10 },
    { id: 2, name: 'Dr. Sarah Jones', specialization: 'Neurology', email: 'sarah@hcps.com', phone: '9876543211', status: 'active', experience: 8 },
    { id: 3, name: 'Dr. Michael Brown', specialization: 'Orthopedics', email: 'michael@hcps.com', phone: '9876543212', status: 'on-leave', experience: 12 },
    { id: 4, name: 'Dr. Emily Davis', specialization: 'Pediatrics', email: 'emily@hcps.com', phone: '9876543213', status: 'active', experience: 6 },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    specialization: '',
    phone: '',
    experience: '',
    status: 'active'
  });

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddDoctor = () => {
    if (selectedDoctor) {
      // Update existing doctor
      setDoctors(doctors.map(d => d.id === selectedDoctor.id ? { ...formData, id: selectedDoctor.id } : d));
    } else {
      // Add new doctor
      const newDoctor = { ...formData, id: doctors.length + 1 };
      setDoctors([...doctors, newDoctor]);
    }
    setShowModal(false);
    setSelectedDoctor(null);
    setFormData({
      name: '',
      email: '',
      specialization: '',
      phone: '',
      experience: '',
      status: 'active'
    });
  };

  const handleEdit = (doctor) => {
    setSelectedDoctor(doctor);
    setFormData(doctor);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      setDoctors(doctors.filter(d => d.id !== id));
    }
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="manage-doctors">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Doctors</h2>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <Plus className="me-2" />
          Add New Doctor
        </Button>
      </div>

      <Card className="mb-4">
        <Card.Body>
          <InputGroup className="mb-3">
            <InputGroup.Text>
              <Search />
            </InputGroup.Text>
            <Form.Control
              placeholder="Search doctors by name, specialization, or email..."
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
          <h5 className="mb-0">Doctors List ({filteredDoctors.length})</h5>
        </Card.Header>
        <Card.Body>
          <Table responsive hover>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Specialization</th>
                <th>Contact</th>
                <th>Experience</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.map((doctor) => (
                <tr key={doctor.id}>
                  <td>#{doctor.id}</td>
                  <td>
                    <strong>{doctor.name}</strong>
                    <div className="text-muted small">{doctor.email}</div>
                  </td>
                  <td>{doctor.specialization}</td>
                  <td>{doctor.phone}</td>
                  <td>{doctor.experience} years</td>
                  <td>
                    <Badge bg={doctor.status === 'active' ? 'success' : 'warning'}>
                      {doctor.status === 'active' ? 'Active' : 'On Leave'}
                    </Badge>
                  </td>
                  <td>
                    <div className="table-actions">
                      <Button variant="outline-info" size="sm" onClick={() => handleEdit(doctor)}>
                        <Eye />
                      </Button>
                      <Button variant="outline-primary" size="sm" onClick={() => handleEdit(doctor)}>
                        <Pencil />
                      </Button>
                      <Button variant="outline-danger" size="sm" onClick={() => handleDelete(doctor.id)}>
                        <Trash />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedDoctor ? 'Edit Doctor' : 'Add New Doctor'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Dr. John Smith"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    placeholder="doctor@hcps.com"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Specialization</Form.Label>
                  <Form.Control
                    type="text"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleFormChange}
                    placeholder="Cardiology"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    placeholder="9876543210"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Experience (years)</Form.Label>
                  <Form.Control
                    type="number"
                    name="experience"
                    value={formData.experience}
                    onChange={handleFormChange}
                    placeholder="10"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    name="status"
                    value={formData.status}
                    onChange={handleFormChange}
                  >
                    <option value="active">Active</option>
                    <option value="on-leave">On Leave</option>
                    <option value="inactive">Inactive</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddDoctor}>
            {selectedDoctor ? 'Update' : 'Save'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ManageDoctors;