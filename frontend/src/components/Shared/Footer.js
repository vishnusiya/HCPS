import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <Container>
        <Row>
          <Col md={6}>
            <h5>Health Care Portal System</h5>
            <p className="text-muted">
              A comprehensive hospital management system for efficient healthcare delivery.
            </p>
          </Col>
          <Col md={3}>
            <h6>Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-muted text-decoration-none">Home</a></li>
              <li><a href="/about" className="text-muted text-decoration-none">About</a></li>
              <li><a href="/contact" className="text-muted text-decoration-none">Contact</a></li>
            </ul>
          </Col>
          <Col md={3}>
            <h6>Contact</h6>
            <ul className="list-unstyled text-muted">
              <li>Email: info@hcps.com</li>
              <li>Phone: +91 9876543210</li>
              <li>Address: IGNOU, Delhi</li>
            </ul>
          </Col>
        </Row>
        <hr className="text-muted" />
        <Row>
          <Col className="text-center">
            <p className="mb-0 text-muted">
              © {new Date().getFullYear()} Health Care Portal System. BCA Project - IGNOU.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;