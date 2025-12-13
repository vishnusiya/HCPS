import React from 'react';
import { useParams } from 'react-router-dom';

const PatientHistoryDoctor = () => {
  const { patientId } = useParams(); // Assuming patientId can be passed via URL

  // Dummy data for patient history
  const dummyPatientHistory = {
    101: {
      name: 'John Doe',
      dob: '1990-05-15',
      history: [
        { date: '2025-12-10', diagnosis: 'Common Cold', treatment: 'Rest, Fluids', doctor: 'Dr. Emily White' },
        { date: '2025-08-20', diagnosis: 'Seasonal Allergies', treatment: 'Antihistamines', doctor: 'Dr. Emily White' },
      ],
    },
    104: {
      name: 'Sarah Connor',
      dob: '1985-11-22',
      history: [
        { date: '2025-12-05', diagnosis: 'Routine Check-up', treatment: 'N/A', doctor: 'Dr. Emily White' },
        { date: '2025-06-12', diagnosis: 'Migraine', treatment: 'Painkillers, rest', doctor: 'Dr. Emily White' },
      ],
    },
    105: {
      name: 'Mike Ross',
      dob: '2001-01-01',
      history: [
        { date: '2025-11-28', diagnosis: 'Asthma exacerbation', treatment: 'Inhaler adjustment', doctor: 'Dr. Emily White' },
      ],
    },
  };

  const patient = dummyPatientHistory[patientId] || { name: 'Unknown Patient', dob: 'N/A', history: [] };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Patient History for {patient.name} (Doctor View)</h2>
      <p><strong>Date of Birth:</strong> {patient.dob}</p>

      {patient.history.length > 0 ? (
        <div className="accordion" id="patientHistoryAccordion">
          {patient.history.map((record, index) => (
            <div className="accordion-item" key={index}>
              <h2 className="accordion-header" id={`heading${index}`}>
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${index}`}
                  aria-expanded="false"
                  aria-controls={`collapse${index}`}
                >
                  {record.date} - {record.diagnosis}
                </button>
              </h2>
              <div
                id={`collapse${index}`}
                className="accordion-collapse collapse"
                aria-labelledby={`heading${index}`}
                data-bs-parent="#patientHistoryAccordion"
              >
                <div className="accordion-body">
                  <p><strong>Doctor:</strong> {record.doctor}</p>
                  <p><strong>Diagnosis:</strong> {record.diagnosis}</p>
                  <p><strong>Treatment:</strong> {record.treatment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="alert alert-info" role="alert">
          No medical history found for this patient.
        </div>
      )}
    </div>
  );
};

export default PatientHistoryDoctor;
