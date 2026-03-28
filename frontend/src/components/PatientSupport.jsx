import React, { useState } from 'react';

const PatientSupport = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, role: 'patient' }),
      });
      if (response.ok) {
        setStatus('Submission successful!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('Submission failed.');
      }
    } catch (error) {
      setStatus('Error connecting to server.');
    }
  };

  return (
    <div className="page-layout">
      <div className="page-content">
        <h2>Patient Support Services</h2>
        <p>Navigating healthcare challenges can be overwhelming, but you do not have to do it alone. Our network of dedicated volunteers is here to provide free, confidential assistance tailored specifically to your needs.</p>
        <ul className="content-list">
          <li><strong>Transportation:</strong> Rides to and from medical appointments.</li>
          <li><strong>Daily Errands:</strong> Prescription pickups and grocery delivery.</li>
          <li><strong>Companionship:</strong> Regular check-ins and mental health support.</li>
          <li><strong>Guidance:</strong> Assistance with complex healthcare paperwork.</li>
        </ul>
        <p>Fill out the form below with your details, and a care coordinator will contact you within 24 hours to match you with a volunteer.</p>
      </div>
      <div className="form-container">
        <h2>Request Support</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>How can we help you?</label>
            <textarea name="message" value={formData.message} onChange={handleChange} required />
          </div>
          <button type="submit">Submit Request</button>
        </form>
        {status && <p className="status-message">{status}</p>}
      </div>
    </div>
  );
};

export default PatientSupport;