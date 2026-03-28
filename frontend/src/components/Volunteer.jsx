import React, { useState } from 'react';

const Volunteer = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, role: 'volunteer' }),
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
        <h2>Make a Difference Today</h2>
        <p>Volunteers are the backbone of our mini healthcare network. By offering just a few hours of your week, you can dramatically improve the quality of life for a patient going through a difficult time.</p>
        <ul className="content-list">
          <li><strong>Flexible Hours:</strong> Choose when and how often you want to help.</li>
          <li><strong>Community Impact:</strong> Directly support individuals in your local area.</li>
          <li><strong>Skill Building:</strong> Gain experience in caregiving, empathy, and logistics.</li>
        </ul>
        <p>No prior medical experience is required for general volunteering. Please let us know your availability and any specific skills you possess in the form below.</p>
      </div>
      <div className="form-container">
        <h2>Volunteer Registration</h2>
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
            <label>Availability & Skills:</label>
            <textarea name="message" value={formData.message} onChange={handleChange} required />
          </div>
          <button type="submit">Register as Volunteer</button>
        </form>
        {status && <p className="status-message">{status}</p>}
      </div>
    </div>
  );
};

export default Volunteer;