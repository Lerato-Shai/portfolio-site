// Includes a form for sending messages and a section showing email, phone, and address


import React, { useState } from 'react';
import '../App.css';
import emailIcon from '../assets/email-icon.png';
import phoneIcon from '../assets/phone-icon.png';
import locationIcon from '../assets/location-icon.png';

function Contact() {
  // useState hook to store and update form data
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  // Updates the input fields dynamically as user types
  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  // Displays a thank-you alert when form is submitted
  function handleSubmit(event) {
    event.preventDefault(); 
    alert("Thank you for contacting me, " + formData.name + "!");
    setFormData({ name: '', email: '', message: '' }); // Reset form
  }

  // Static contact details with icons
  const contactDetails = [
    { type: 'Email', value: 'letlanthengleraro4@gmail.com', icon: emailIcon },
    { type: 'Phone', value: '+27 448 8857', icon: phoneIcon },
    { type: 'Location', value: '1892 Lebowakgomo, Limpopo', icon: locationIcon }
  ];

  return (
    <section id="contact" className="contact">
      {/* Intro text for contact section */}
      <div className="contact-header">
        <h2>Get in Touch</h2>
        <p>Interested in working together or discussing a project? I’d be glad to hear from you.</p>
      </div>

      <div className="contact-container">
        {/* Left side: contact form */}
        <div className="contact-left">
          <h3>Contact Form</h3>
          <form onSubmit={handleSubmit}>
            <div>
              <label>Name:</label>
              <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />
            </div>
            <div>
              <label>Email:</label>
              <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />
            </div>
            <div>
              <label>Message:</label>
              <textarea name="message" placeholder="Write your message here…" value={formData.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn">Send</button>
          </form>
        </div>

        {/* Right side: static personal details */}
        <div className="contact-right">
          {contactDetails.map((detail, index) => (
            <div key={index} className="contact-item">
              <img src={detail.icon} alt={detail.type} />
              <p>{detail.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
