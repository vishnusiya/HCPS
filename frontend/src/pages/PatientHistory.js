import React from 'react';

const PatientHistory = () => {
  // Dummy data for patient's medical history
  const medicalHistory = [
    {
      id: 1,
      date: '2025-11-15',
      doctor: 'Dr. Emily White',
      specialty: 'Pediatrics',
      diagnosis: 'Seasonal Flu',
      treatment: 'Prescribed antiviral medication, rest, and fluids.',
      notes: 'Patient presented with fever, cough, and body aches. Symptoms improved after 3 days.',
    },
    {
      id: 2,
      date: '2025-08-01',
      doctor: 'Dr. Bob Johnson',
      specialty: 'General Physician',
      diagnosis: 'Routine Check-up',
      treatment: 'Advised on healthy diet and exercise. All vitals normal.',
      notes: 'Annual physical examination. No significant concerns.',
    },
    {
      id: 3,
      date: '2024-03-20',
      doctor: 'Dr. Alice Smith',
      specialty: 'Cardiology',
      diagnosis: 'Mild Hypertension',
      treatment: 'Lifestyle changes recommended. Monitor blood pressure regularly.',
      notes: 'Initial diagnosis of hypertension. Patient advised to reduce sodium intake.',
    },
  ];

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Your Medical History</h2>

      {medicalHistory.length > 0 ? (
        <div className="accordion" id="medicalHistoryAccordion">
          {medicalHistory.map((record) => (
            <div className="accordion-item" key={record.id}>
              <h2 className="accordion-header" id={`heading${record.id}`}>
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${record.id}`}
                  aria-expanded="false"
                  aria-controls={`collapse${record.id}`}
                >
                  {record.date} - {record.diagnosis} (Dr. {record.doctor})
                </button>
              </h2>
              <div
                id={`collapse${record.id}`}
                className="accordion-collapse collapse"
                aria-labelledby={`heading${record.id}`}
                data-bs-parent="#medicalHistoryAccordion"
              >
                <div className="accordion-body">
                  <p><strong>Doctor:</strong> {record.doctor} ({record.specialty})</p>
                  <p><strong>Diagnosis:</strong> {record.diagnosis}</p>
                  <p><strong>Treatment:</strong> {record.treatment}</p>
                  <p><strong>Notes:</strong> {record.notes}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="alert alert-info" role="alert">
          No medical history records found.
        </div>
      )}
    </div>
  );
};

export default PatientHistory;
