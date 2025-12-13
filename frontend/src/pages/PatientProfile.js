import React, { useState } from 'react';

const PatientProfile = () => {
  // Dummy data for patient's profile
  const [patientInfo, setPatientInfo] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    dob: '1990-05-15',
    phone: '555-0001',
    address: '456 Oak Ave, Townsville, State',
    bloodGroup: 'A+',
    allergies: 'Penicillin',
    emergencyContact: {
      name: 'Jane Doe',
      phone: '555-0002',
      relationship: 'Spouse',
    },
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('emergencyContact.')) {
      const contactField = name.split('.')[1];
      setPatientInfo(prevInfo => ({
        ...prevInfo,
        emergencyContact: {
          ...prevInfo.emergencyContact,
          [contactField]: value,
        },
      }));
    } else {
      setPatientInfo(prevInfo => ({
        ...prevInfo,
        [name]: value,
      }));
    }
  };

  const handleSave = () => {
    alert('Profile saved! (Dummy action)');
    setIsEditing(false);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Patient Profile</h2>
      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5>Profile Details</h5>
          <button className="btn btn-primary" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
        <div className="card-body">
          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name</label>
              <input type="text" className="form-control" id="name" name="name" value={patientInfo.name} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input type="email" className="form-control" id="email" name="email" value={patientInfo.email} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="dob" className="form-label">Date of Birth</label>
              <input type="date" className="form-control" id="dob" name="dob" value={patientInfo.dob} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="phone" className="form-label">Phone</label>
              <input type="text" className="form-control" id="phone" name="phone" value={patientInfo.phone} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="address" className="form-label">Address</label>
              <textarea className="form-control" id="address" name="address" rows="3" value={patientInfo.address} onChange={handleChange} readOnly={!isEditing}></textarea>
            </div>
            <div className="mb-3">
              <label htmlFor="bloodGroup" className="form-label">Blood Group</label>
              <input type="text" className="form-control" id="bloodGroup" name="bloodGroup" value={patientInfo.bloodGroup} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="allergies" className="form-label">Allergies</label>
              <input type="text" className="form-control" id="allergies" name="allergies" value={patientInfo.allergies} onChange={handleChange} readOnly={!isEditing} />
            </div>

            <h5 className="mt-4">Emergency Contact</h5>
            <div className="mb-3">
              <label htmlFor="emergencyContactName" className="form-label">Name</label>
              <input type="text" className="form-control" id="emergencyContactName" name="emergencyContact.name" value={patientInfo.emergencyContact.name} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="emergencyContactPhone" className="form-label">Phone</label>
              <input type="text" className="form-control" id="emergencyContactPhone" name="emergencyContact.phone" value={patientInfo.emergencyContact.phone} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="emergencyContactRelationship" className="form-label">Relationship</label>
              <input type="text" className="form-control" id="emergencyContactRelationship" name="emergencyContact.relationship" value={patientInfo.emergencyContact.relationship} onChange={handleChange} readOnly={!isEditing} />
            </div>

            {isEditing && (
              <button type="button" className="btn btn-success" onClick={handleSave}>Save Changes</button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default PatientProfile;
