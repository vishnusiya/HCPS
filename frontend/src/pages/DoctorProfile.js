import React, { useState } from 'react';

const DoctorProfile = () => {
  // Dummy data for doctor's profile
  const [doctorInfo, setDoctorInfo] = useState({
    name: 'Dr. Emily White',
    email: 'emily.white@hcps.com',
    specialty: 'Pediatrics',
    phone: '555-9876',
    address: '123 Health St, MediCity, State',
    licenseNumber: 'DR123456',
    bio: 'Dr. Emily White is a board-certified Pediatrician with over 10 years of experience in child healthcare. She is passionate about providing comprehensive and compassionate care to her young patients.',
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoctorInfo(prevInfo => ({
      ...prevInfo,
      [name]: value,
    }));
  };

  const handleSave = () => {
    alert('Profile saved! (Dummy action)');
    setIsEditing(false);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Doctor Profile</h2>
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
              <input type="text" className="form-control" id="name" name="name" value={doctorInfo.name} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input type="email" className="form-control" id="email" name="email" value={doctorInfo.email} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="specialty" className="form-label">Specialty</label>
              <input type="text" className="form-control" id="specialty" name="specialty" value={doctorInfo.specialty} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="phone" className="form-label">Phone</label>
              <input type="text" className="form-control" id="phone" name="phone" value={doctorInfo.phone} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="address" className="form-label">Address</label>
              <textarea className="form-control" id="address" name="address" rows="3" value={doctorInfo.address} onChange={handleChange} readOnly={!isEditing}></textarea>
            </div>
            <div className="mb-3">
              <label htmlFor="licenseNumber" className="form-label">License Number</label>
              <input type="text" className="form-control" id="licenseNumber" name="licenseNumber" value={doctorInfo.licenseNumber} onChange={handleChange} readOnly={!isEditing} />
            </div>
            <div className="mb-3">
              <label htmlFor="bio" className="form-label">Biography</label>
              <textarea className="form-control" id="bio" name="bio" rows="5" value={doctorInfo.bio} onChange={handleChange} readOnly={!isEditing}></textarea>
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

export default DoctorProfile;
