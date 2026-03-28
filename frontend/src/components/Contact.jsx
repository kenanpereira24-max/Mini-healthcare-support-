import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, role: 'contact' }),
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
        <h2>Get in Touch</h2>
        <p>Whether you are an NGO looking to partner with us, a donor wanting to contribute to our operations, or a user experiencing technical issues, our administrative team is ready to help.</p>
        <ul className="content-list">
          <li><strong>Partnerships:</strong> Connect your clinic or NGO with our platform.</li>
          <li><strong>General Inquiries:</strong> Ask questions about our vetting process or data policies.</li>
          <li><strong>Tech Support:</strong> Report bugs or issues with the website.</li>
        </ul>
        <p>Use the contact form to send us a direct message. Our office hours are Monday through Friday, 9:00 AM to 5:00 PM EST.</p>
      </div>
      <div className="form-container">
        <h2>Contact Form</h2>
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
            <label>Your Message:</label>
            <textarea name="message" value={formData.message} onChange={handleChange} required />
          </div>
          <button type="submit">Send Message</button>
        </form>
        {status && <p className="status-message">{status}</p>}
      </div>
    </div>
  );
};

export default Contact;