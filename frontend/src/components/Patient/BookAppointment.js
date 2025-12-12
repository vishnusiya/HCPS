import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Row, Col, Form, Button, Alert, Badge } from 'react-bootstrap';
import { Search, Calendar, Clock, Star, Filter } from 'react-bootstrap-icons';
import { SAMPLE_DOCTORS, SPECIALIZATIONS, TIME_SLOTS } from '../../utils/constants';
import { formatDate, formatCurrency } from '../../utils/helpers';

const BookAppointment = () => {
  const [doctors, setDoctors] = useState(SAMPLE_DOCTORS);
  const [filteredDoctors, setFilteredDoctors] = useState(SAMPLE_DOCTORS);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [reason, setReason] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [booking, setBooking] = useState(false);
  const [availableSlots, setAvailableSlots] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    filterDoctors();
  }, [searchTerm, selectedSpecialization]);

  useEffect(() => {
    if (selectedDoctor) {
      // Generate random available slots for demo
      const slots = TIME_SLOTS.filter(() => Math.random() > 0.3);
      setAvailableSlots(slots);
    }
  }, [selectedDoctor]);

  const filterDoctors = () => {
    let filtered = doctors;

    if (searchTerm) {
      filtered = filtered.filter(doctor =>
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSpecialization) {
      filtered = filtered.filter(doctor =>
        doctor.specialization === selectedSpecialization
      );
    }

    setFilteredDoctors(filtered);
  };

  const handleBookAppointment = () => {
    if (!selectedDoctor || !selectedTime || !reason.trim()) {
      alert('Please fill all required fields');
      return;
    }

    setBooking(true);
    
    // Simulate API call
    setTimeout(() => {
      const appointment = {
        id: Math.random().toString(36).substr(2, 9),
        doctorName: selectedDoctor.name,
        specialization: selectedDoctor.specialization,
        date: selectedDate || new Date().toISOString().split('T')[0],
        time: selectedTime,
        reason: reason.trim(),
        status: 'pending',
        fee: selectedDoctor.fee
      };

      // Save to localStorage for demo
      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      appointments.push(appointment);
      localStorage.setItem('appointments', JSON.stringify(appointments));

      alert(`Appointment booked successfully!\nAppointment ID: ${appointment.id}`);
      navigate('/patient/my-appointments');
      setBooking(false);
    }, 1000);
  };

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setSelectedTime('');
  };

  const getNextAvailableDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    
    return dates;
  };

  return (
    <div className="book-appointment">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Book Appointment</h2>
        <Button variant="outline-secondary" onClick={() => navigate('/patient/my-appointments')}>
          View My Appointments
        </Button>
      </div>

      <Row>
        {/* Left Column - Doctor Selection */}
        <Col md={5}>
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Find a Doctor</h5>
            </Card.Header>
            <Card.Body>
              {/* Search */}
              <div className="mb-3">
                <div className="input-group">
                  <span className="input-group-text">
                    <Search />
                  </span>
                  <Form.Control
                    type="text"
                    placeholder="Search by name or specialization..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {/* Filter */}
              <div className="mb-3">
                <Form.Label>
                  <Filter className="me-2" />
                  Filter by Specialization
                </Form.Label>
                <Form.Select
                  value={selectedSpecialization}
                  onChange={(e) => setSelectedSpecialization(e.target.value)}
                >
                  <option value="">All Specializations</option>
                  {SPECIALIZATIONS.map((spec, index) => (
                    <option key={index} value={spec}>{spec}</option>
                  ))}
                </Form.Select>
              </div>

              {/* Doctors List */}
              <div className="doctors-list custom-scroll" style={{ maxHeight: '400px' }}>
                <h6 className="text-muted mb-3">
                  Available Doctors ({filteredDoctors.length})
                </h6>
                {filteredDoctors.map((doctor) => (
                  <div
                    key={doctor.id}
                    className={`doctor-card ${selectedDoctor?.id === doctor.id ? 'selected' : ''}`}
                    onClick={() => handleDoctorSelect(doctor)}
                  >
                    <Row className="align-items-center">
                      <Col xs={3}>
                        <div className="text-center">
                          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto" 
                               style={{ width: '60px', height: '60px' }}>
                            <span className="fw-bold">
                              {doctor.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                      </Col>
                      <Col xs={9}>
                        <h6 className="mb-1">{doctor.name}</h6>
                        <p className="text-muted small mb-1">
                          {doctor.specialization}
                        </p>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <Star className="text-warning me-1" size={14} />
                            <span className="small">{doctor.rating} ({doctor.reviews} reviews)</span>
                          </div>
                          <div className="text-success fw-bold">
                            {formatCurrency(doctor.fee)}
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column - Appointment Details */}
        <Col md={7}>
          {selectedDoctor ? (
            <>
              {/* Selected Doctor Info */}
              <Card className="mb-4">
                <Card.Body>
                  <Row className="align-items-center">
                    <Col md={2}>
                      <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" 
                           style={{ width: '80px', height: '80px' }}>
                        <span className="fw-bold fs-4">
                          {selectedDoctor.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    </Col>
                    <Col md={6}>
                      <h4>{selectedDoctor.name}</h4>
                      <p className="text-muted mb-1">{selectedDoctor.specialization}</p>
                      <p className="mb-1">
                        <Star className="text-warning me-1" />
                        {selectedDoctor.rating} • {selectedDoctor.reviews} reviews
                      </p>
                      <p className="text-success mb-0">
                        <i className="fas fa-rupee-sign me-1"></i>
                        {selectedDoctor.fee} consultation fee
                      </p>
                    </Col>
                    <Col md={4} className="text-end">
                      <Button 
                        variant="outline-secondary" 
                        size="sm"
                        onClick={() => setSelectedDoctor(null)}
                      >
                        Change Doctor
                      </Button>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>

              {/* Date Selection */}
              <Card className="mb-4">
                <Card.Header>
                  <h5 className="mb-0">
                    <Calendar className="me-2" />
                    Select Date
                  </h5>
                </Card.Header>
                <Card.Body>
                  <div className="date-selection">
                    {getNextAvailableDates().map((dateStr) => (
                      <button
                        key={dateStr}
                        className={`date-btn ${selectedDate === dateStr ? 'active' : ''}`}
                        onClick={() => setSelectedDate(dateStr)}
                      >
                        {new Date(dateStr).toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </button>
                    ))}
                  </div>
                </Card.Body>
              </Card>

              {/* Time Slots */}
              {selectedDate && (
                <Card className="mb-4">
                  <Card.Header>
                    <h5 className="mb-0">
                      <Clock className="me-2" />
                      Select Time Slot
                    </h5>
                  </Card.Header>
                  <Card.Body>
                    {availableSlots.length > 0 ? (
                      <div className="time-slots-container">
                        {availableSlots.map((slot, index) => (
                          <button
                            key={index}
                            className={`time-slot ${selectedTime === slot ? 'selected' : ''}`}
                            onClick={() => setSelectedTime(slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <Alert variant="info">
                        No available slots for this date. Please select another date.
                      </Alert>
                    )}
                  </Card.Body>
                </Card>
              )}

              {/* Reason for Appointment */}
              {selectedTime && (
                <Card className="mb-4">
                  <Card.Header>
                    <h5 className="mb-0">Reason for Appointment</h5>
                  </Card.Header>
                  <Card.Body>
                    <Form.Group>
                      <Form.Label>
                        Please describe your symptoms or reason for appointment
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Example: Having persistent headache for 3 days, fever, and fatigue..."
                      />
                      <Form.Text className="text-muted">
                        Be as specific as possible to help the doctor prepare.
                      </Form.Text>
                    </Form.Group>
                  </Card.Body>
                </Card>
              )}

              {/* Appointment Summary */}
              {selectedTime && reason && (
                <Card className="mb-4">
                  <Card.Header className="bg-light">
                    <h5 className="mb-0">Appointment Summary</h5>
                  </Card.Header>
                  <Card.Body>
                    <Row>
                      <Col md={6}>
                        <p className="mb-2">
                          <strong>Doctor:</strong> {selectedDoctor.name}
                        </p>
                        <p className="mb-2">
                          <strong>Specialization:</strong> {selectedDoctor.specialization}
                        </p>
                        <p className="mb-2">
                          <strong>Date:</strong> {formatDate(selectedDate)}
                        </p>
                        <p className="mb-0">
                          <strong>Time:</strong> {selectedTime}
                        </p>
                      </Col>
                      <Col md={6}>
                        <p className="mb-2">
                          <strong>Consultation Fee:</strong> {formatCurrency(selectedDoctor.fee)}
                        </p>
                        <p className="mb-2">
                          <strong>Duration:</strong> 30 minutes
                        </p>
                        <p className="mb-0">
                          <strong>Reason:</strong> {truncateText(reason, 50)}
                        </p>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              )}

              {/* Book Button */}
              {selectedTime && reason && (
                <div className="text-center">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleBookAppointment}
                    disabled={booking || !reason.trim()}
                    className="px-5"
                  >
                    {booking ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Booking...
                      </>
                    ) : (
                      'Confirm & Book Appointment'
                    )}
                  </Button>
                  <p className="text-muted mt-2 small">
                    By booking, you agree to our terms and conditions
                  </p>
                </div>
              )}
            </>
          ) : (
            <Card className="text-center py-5">
              <Card.Body>
                <Calendar size={64} className="text-muted mb-3" />
                <h4>Select a Doctor</h4>
                <p className="text-muted">
                  Please select a doctor from the list to book an appointment
                </p>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </div>
  );
};

// Helper function for text truncation
const truncateText = (text, maxLength) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export default BookAppointment;