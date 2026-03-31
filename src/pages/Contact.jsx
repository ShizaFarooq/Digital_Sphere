
import React, { useRef } from 'react';
import './Contact.css';

export default function Contact() {
  const nameRef = useRef();
  const emailRef = useRef();
  const messageRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${nameRef.current.value}!\nEmail: ${emailRef.current.value}\nMessage: ${messageRef.current.value}`);
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We would love to hear from you! Whether you have a question about features, pricing, or anything else — our team is ready to answer all your questions.</p>
      </div>

      <div className="contact-content">
        <form onSubmit={handleSubmit} className="contact-form">
          <label htmlFor="name">Full Name</label>
          <input id="name" type="text" ref={nameRef} placeholder="Enter your name" required />

          <label htmlFor="email">Email Address</label>
          <input id="email" type="email" ref={emailRef} placeholder="Enter your email" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" rows="5" ref={messageRef} placeholder="Type your message here..." required></textarea>

          <button type="submit">Send Message</button>
        </form>

        <div className="contact-details">
          <h2>Our Office</h2>
          <p>123 React Street<br />Code City, 101010<br />Country: DevLand</p>

          <h3>Phone</h3>
          <p>+1 (234) 567-8901</p>

          <h3>Email</h3>
          <p>info@myreactsite.com</p>

          <h3>Working Hours</h3>
          <p>Monday to Friday<br />9:00 AM - 5:00 PM</p>
        </div>
      </div>

      <div className="contact-footer-note">
        <p>We usually reply within 24 hours. Thank you for reaching out!</p>
      </div>
    </div>
  );
}
