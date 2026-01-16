import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-page">
      <div className="contact-header">
        <h1>Get in Touch with EduBridge</h1>
        <p>
          Have questions about studying abroad? Our team is here to help you.
        </p>
      </div>

      <div className="contact-container">
        {/* Contact Form */}
        <form className="contact-form">
          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter full name" />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="Enter email address" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Mobile Number</label>
              <input type="tel" placeholder="Enter mobile number" />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <select>
                <option>Select a subject</option>
                <option>Study Abroad</option>
                <option>Visa Assistance</option>
                <option>University Selection</option>
              </select>
            </div>
          </div>

          <div className="form-group full">
            <label>Message</label>
            <textarea placeholder="Type your message here..." />
          </div>

          <button className="submit-btn">Send Message</button>
        </form>
      </div>

      {/* Map */}
      <div className="map-section">
        <iframe
          title="map"
          src="https://www.google.com/maps?q=Berlin&output=embed"
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;
