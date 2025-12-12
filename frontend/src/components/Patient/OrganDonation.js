import React, { useState } from 'react';
import { Card, Form, Button, Table, Badge, Alert, Tabs, Tab } from 'react-bootstrap';
import { Heart, Search, Plus, CheckCircle } from 'react-bootstrap-icons';

const OrganDonation = () => {
  const [donorForm, setDonorForm] = useState({
    name: '',
    age: '',
    bloodGroup: '',
    organType: '',
    contact: '',
    email: '',
    consent: false
  });

  const [searchForm, setSearchForm] = useState({
    organType: '',
    bloodGroup: ''
  });

  const [donors] = useState([
    { id: 1, name: 'John Doe', age: 28, bloodGroup: 'O+', organType: 'Kidney', contact: '9876543210', status: 'available' },
    { id: 2, name: 'Alice Smith', age: 35, bloodGroup: 'A+', organType: 'Liver', contact: '9876543211', status: 'available' },
    { id: 3, name: 'Bob Johnson', age: 42, bloodGroup: 'B+', organType: 'Heart', contact: '9876543212', status: 'not-available' },
    { id: 4, name: 'Emma Wilson', age: 29, bloodGroup: 'AB+', organType: 'Eyes', contact: '9876543213', status: 'available' },
  ]);

  const [myDonation] = useState({
    registered: true,
    organType: 'Kidney',
    bloodGroup: 'O+',
    registeredDate: '2024-01-15',
    status: 'active',
    notes: 'Available for donation'
  });

  const handleDonorSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for registering as an organ donor! Your information has been saved.');
    setDonorForm({
      name: '',
      age: '',
      bloodGroup: '',
      organType: '',
      contact: '',
      email: '',
      consent: false
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    alert('Searching for donors...');
  };

  return (
    <div className="organ-donation">
      <h2 className="mb-4">Organ Donation</h2>

      <Tabs defaultActiveKey="register" className="mb-4">
        <Tab eventKey="register" title="Register as Donor">
          <Card>
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">
                <Heart className="me-2" />
                Become an Organ Donor
              </h5>
            </Card.Header>
            <Card.Body>
              <Alert variant="info" className="mb-4">
                <Heart className="me-2" />
                Your decision to become an organ donor can save up to 8 lives and improve the quality of life for many others.
              </Alert>

              {myDonation.registered ? (
                <Card className="mb-4 border-success">
                  <Card.Body>
                    <div className="d-flex align-items-center">
                      <CheckCircle size={32} className="text-success me-3" />
                      <div>
                        <h5 className="text-success">You are a registered organ donor!</h5>
                        <p className="mb-0">
                          Organ: <Badge bg="primary">{myDonation.organType}</Badge>{' '}
                          Blood Group: <Badge bg="danger">{myDonation.bloodGroup}</Badge>{' '}
                          Status: <Badge bg="success">{myDonation.status}</Badge>
                        </p>
                        <small className="text-muted">
                          Registered on: {new Date(myDonation.registeredDate).toLocaleDateString()}
                        </small>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              ) : (
                <Form onSubmit={handleDonorSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Full Name</Form.Label>
                        <Form.Control
                          type="text"
                          value={donorForm.name}
                          onChange={(e) => setDonorForm({...donorForm, name: e.target.value})}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Age</Form.Label>
                        <Form.Control
                          type="number"
                          value={donorForm.age}
                          onChange={(e) => setDonorForm({...donorForm, age: e.target.value})}
                          required
                          min="18"
                          max="65"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Blood Group</Form.Label>
                        <Form.Select
                          value={donorForm.bloodGroup}
                          onChange={(e) => setDonorForm({...donorForm, bloodGroup: e.target.value})}
                          required
                        >
                          <option value="">Select Blood Group</option>
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Organ for Donation</Form.Label>
                        <Form.Select
                          value={donorForm.organType}
                          onChange={(e) => setDonorForm({...donorForm, organType: e.target.value})}
                          required
                        >
                          <option value="">Select Organ</option>
                          <option value="Kidney">Kidney</option>
                          <option value="Liver">Liver</option>
                          <option value="Heart">Heart</option>
                          <option value="Lungs">Lungs</option>
                          <option value="Eyes">Eyes</option>
                          <option value="Pancreas">Pancreas</option>
                          <option value="Bone Marrow">Bone Marrow</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Contact Number</Form.Label>
                        <Form.Control
                          type="tel"
                          value={donorForm.contact}
                          onChange={(e) => setDonorForm({...donorForm, contact: e.target.value})}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          value={donorForm.email}
                          onChange={(e) => setDonorForm({...donorForm, email: e.target.value})}
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-4">
                    <Form.Check
                      type="checkbox"
                      label="I hereby give my consent to register as an organ donor and understand the implications of this decision."
                      checked={donorForm.consent}
                      onChange={(e) => setDonorForm({...donorForm, consent: e.target.checked})}
                      required
                    />
                  </Form.Group>

                  <Button variant="primary" type="submit" className="w-100">
                    <Heart className="me-2" />
                    Register as Organ Donor
                  </Button>
                </Form>
              )}
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="search" title="Search Donors">
          <Card>
            <Card.Header>
              <h5 className="mb-0">
                <Search className="me-2" />
                Search Organ Donors
              </h5>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSearch} className="mb-4">
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Organ Type</Form.Label>
                      <Form.Select
                        value={searchForm.organType}
                        onChange={(e) => setSearchForm({...searchForm, organType: e.target.value})}
                      >
                        <option value="">All Organs</option>
                        <option value="Kidney">Kidney</option>
                        <option value="Liver">Liver</option>
                        <option value="Heart">Heart</option>
                        <option value="Lungs">Lungs</option>
                        <option value="Eyes">Eyes</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Blood Group</Form.Label>
                      <Form.Select
                        value={searchForm.bloodGroup}
                        onChange={(e) => setSearchForm({...searchForm, bloodGroup: e.target.value})}
                      >
                        <option value="">All Blood Groups</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
                <Button variant="primary" type="submit">
                  <Search className="me-2" />
                  Search Donors
                </Button>
              </Form>

              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Donor ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Blood Group</th>
                    <th>Organ</th>
                    <th>Contact</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {donors.map((donor) => (
                    <tr key={donor.id}>
                      <td>#DON{donor.id}</td>
                      <td>{donor.name}</td>
                      <td>{donor.age} years</td>
                      <td><Badge bg="danger">{donor.bloodGroup}</Badge></td>
                      <td>{donor.organType}</td>
                      <td>{donor.contact}</td>
                      <td>
                        <Badge bg={donor.status === 'available' ? 'success' : 'secondary'}>
                          {donor.status === 'available' ? 'Available' : 'Not Available'}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="info" title="Information">
          <Card>
            <Card.Header>
              <h5 className="mb-0">
                <i className="fas fa-info-circle me-2"></i>
                Organ Donation Information
              </h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-4">
                <h5>Why Become an Organ Donor?</h5>
                <ul>
                  <li>One organ donor can save up to 8 lives</li>
                  <li>Improve the quality of life for many others</li>
                  <li>Leave a lasting legacy</li>
                  <li>Help eliminate the organ waiting list</li>
                </ul>
              </div>

              <div className="mb-4">
                <h5>Organs That Can Be Donated</h5>
                <Row>
                  <Col md={6}>
                    <ul>
                      <li>Kidneys (2)</li>
                      <li>Liver</li>
                      <li>Heart</li>
                      <li>Lungs (2)</li>
                    </ul>
                  </Col>
                  <Col md={6}>
                    <ul>
                      <li>Pancreas</li>
                      <li>Intestines</li>
                      <li>Eyes (Corneas)</li>
                      <li>Tissue (Skin, bones)</li>
                    </ul>
                  </Col>
                </Row>
              </div>

              <div>
                <h5>Contact Information</h5>
                <p>
                  For more information about organ donation, please contact our transplant coordinator:
                  <br />
                  <strong>Phone:</strong> 1800-XXX-XXXX
                  <br />
                  <strong>Email:</strong> transplant@hcps.com
                </p>
              </div>
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>
    </div>
  );
};

export default OrganDonation;