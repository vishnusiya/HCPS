export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

export const USER_ROLES = {
  ADMIN: 'admin',
  DOCTOR: 'doctor',
  PATIENT: 'patient'
};

export const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

export const APPOINTMENT_STATUS_COLORS = {
  pending: 'warning',
  confirmed: 'info',
  completed: 'success',
  cancelled: 'danger'
};

export const APPOINTMENT_STATUS_LABELS = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled'
};

export const BLOOD_GROUPS = [
  'A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'
];

export const ORGAN_TYPES = [
  'Kidney', 'Liver', 'Heart', 'Lungs', 'Pancreas', 'Eyes', 'Bone Marrow'
];

export const SPECIALIZATIONS = [
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Dermatology',
  'Gynecology',
  'Urology',
  'Ophthalmology',
  'ENT',
  'General Medicine'
];

export const GENDER_OPTIONS = [
  'Male', 'Female', 'Other'
];

export const TIME_SLOTS = [
  '09:00 AM', '09:30 AM',
  '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM',
  '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM'
];

export const SAMPLE_DOCTORS = [
  {
    id: 1,
    name: 'Dr. John Smith',
    specialization: 'Cardiology',
    experience: 10,
    fee: 500,
    rating: 4.5,
    reviews: 120,
    available: true
  },
  {
    id: 2,
    name: 'Dr. Sarah Jones',
    specialization: 'Neurology',
    experience: 8,
    fee: 600,
    rating: 4.7,
    reviews: 95,
    available: true
  },
  {
    id: 3,
    name: 'Dr. Michael Brown',
    specialization: 'Orthopedics',
    experience: 12,
    fee: 550,
    rating: 4.8,
    reviews: 150,
    available: true
  },
  {
    id: 4,
    name: 'Dr. Emily Davis',
    specialization: 'Pediatrics',
    experience: 6,
    fee: 450,
    rating: 4.6,
    reviews: 85,
    available: true
  }
];

export const SAMPLE_APPOINTMENTS = [
  {
    id: 1,
    doctorName: 'Dr. John Smith',
    specialization: 'Cardiology',
    date: '2024-12-20',
    time: '10:00 AM',
    reason: 'Regular checkup',
    status: 'confirmed'
  },
  {
    id: 2,
    doctorName: 'Dr. Sarah Jones',
    specialization: 'Neurology',
    date: '2024-12-22',
    time: '02:30 PM',
    reason: 'Headache consultation',
    status: 'pending'
  }
];