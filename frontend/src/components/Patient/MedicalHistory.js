import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge } from 'react-bootstrap';
import { 
  Person,           // Changed from User
  Calendar,
  FileMedical,
  Heart,
  Download,
  Printer
} from 'react-bootstrap-icons';

const MedicalHistory = () => {
  const [medicalRecords, setMedicalRecords] = useState([
    {
      id: 1,
      date: '2024-01-15',
      doctor: 'Dr. Smith',
      diagnosis: 'Regular Checkup',
      treatment: 'General examination',
      status: 'Completed'
    },
    {
      id: 2,
      date: '2023-11-20',
      doctor: 'Dr. Johnson',
      diagnosis: 'Influenza',
      treatment: 'Prescribed medication',
      status: 'Completed'
    }
  ]);

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="display-5">
            <FileMedical className="me-2" />
            Medical History
          </h1>
          <p className="lead">View and manage your medical records</p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={4}>
          <Card className="h-100">
            <Card.Body className="text-center">
              <Person size={48} className="text-primary mb-3" />
              <Card.Title>Patient Information</Card.Title>
              <Card.Text>
                John Doe<br />
                Patient ID: P12345<br />
                Date of Birth: 1985-05-15<br />
                Blood Type: O+
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Recent Medical Records</Card.Title>
              <Table responsive striped hover>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Doctor</th>
                    <th>Diagnosis</th>
                    <th>Treatment</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {medicalRecords.map(record => (
                    <tr key={record.id}>
                      <td>
                        <Calendar className="me-2" />
                        {record.date}
                      </td>
                      <td>{record.doctor}</td>
                      <td>{record.diagnosis}</td>
                      <td>{record.treatment}</td>
                      <td>
                        <Badge bg="success">{record.status}</Badge>
                      </td>
                      <td>
                        <Button variant="outline-primary" size="sm" className="me-2">
                          <Download /> View
                        </Button>
                        <Button variant="outline-secondary" size="sm">
                          <Printer /> Print
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5>
                <Heart className="me-2 text-danger" />
                Health Summary
              </h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <h6>Allergies</h6>
                  <ul>
                    <li>Penicillin</li>
                    <li>Pollen</li>
                  </ul>
                </Col>
                <Col md={6}>
                  <h6>Chronic Conditions</h6>
                  <ul>
                    <li>None reported</li>
                  </ul>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <h6>Current Medications</h6>
                  <ul>
                    <li>Multivitamin - Daily</li>
                    <li>Vitamin D - 1000IU daily</li>
                  </ul>
                </Col>
                <Col md={6}>
                  <h6>Immunizations</h6>
                  <ul>
                    <li>Flu Vaccine (2023)</li>
                    <li>COVID-19 Booster (2023)</li>
                  </ul>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default MedicalHistory;