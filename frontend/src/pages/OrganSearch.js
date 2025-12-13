import React, { useState } from 'react';

const OrganSearch = () => {
  // Dummy data for available organs
  const [organs, setOrgans] = useState([
    { id: 1, type: 'Kidney', bloodType: 'A+', compatibility: 'High', location: 'New Delhi', status: 'Available', donorId: 'D101' },
    { id: 2, type: 'Liver', bloodType: 'B-', compatibility: 'Medium', location: 'Mumbai', status: 'Available', donorId: 'D102' },
    { id: 3, type: 'Heart', bloodType: 'O+', compatibility: 'High', location: 'Chennai', status: 'Available', donorId: 'D103' },
    { id: 4, type: 'Lung', bloodType: 'AB+', compatibility: 'Low', location: 'Kolkata', status: 'Available', donorId: 'D104' },
    { id: 5, type: 'Kidney', bloodType: 'O-', compatibility: 'High', location: 'Bangalore', status: 'Available', donorId: 'D105' },
  ]);

  const [filterType, setFilterType] = useState('');
  const [filterBloodType, setFilterBloodType] = useState('');

  const filteredOrgans = organs.filter(organ => {
    return (
      (filterType === '' || organ.type.toLowerCase().includes(filterType.toLowerCase())) &&
      (filterBloodType === '' || organ.bloodType.toLowerCase() === filterBloodType.toLowerCase())
    );
  });

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Organ Search</h2>

      <div className="card mb-4">
        <div className="card-header">
          Filter Organs
        </div>
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="organType" className="form-label">Organ Type</label>
              <input
                type="text"
                className="form-control"
                id="organType"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                placeholder="e.g., Kidney, Liver"
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="bloodType" className="form-label">Blood Type</label>
              <select
                className="form-select"
                id="bloodType"
                value={filterBloodType}
                onChange={(e) => setFilterBloodType(e.target.value)}
              >
                <option value="">All</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {filteredOrgans.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Blood Type</th>
                <th>Compatibility</th>
                <th>Location</th>
                <th>Status</th>
                <th>Donor ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrgans.map(organ => (
                <tr key={organ.id}>
                  <td>{organ.id}</td>
                  <td>{organ.type}</td>
                  <td>{organ.bloodType}</td>
                  <td>{organ.compatibility}</td>
                  <td>{organ.location}</td>
                  <td><span className={`badge bg-${organ.status === 'Available' ? 'success' : 'danger'}`}>{organ.status}</span></td>
                  <td>{organ.donorId}</td>
                  <td>
                    <button className="btn btn-sm btn-primary">Request</button> {/* Dummy action */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="alert alert-warning" role="alert">
          No organs found matching your criteria.
        </div>
      )}
    </div>
  );
};

export default OrganSearch;
