import React from "react";
import "./Footer.css";
import logo from "../../assets/Logo.png"; 
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About */}
        <div className="footer-about">
          <div className="footer-logo">
            <img src={logo} alt="EduBridge" />
            
          </div>
          <h4>About</h4>
          <p>
            EduBridge is a trusted study abroad consultancy helping students
            choose the right university and course worldwide.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Services</a>
          <a href="#">Top Universities</a>
          <a href="#">Top Courses</a>
        </div>

        {/* Services */}
        <div className="footer-links">
          <h4>Our Services</h4>
          <a href="#">University Selection</a>
          <a href="#">Course Guidance</a>
          <a href="#">Entrance Exam Support</a>
          <a href="#">Visa Assistance</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>📍 Ahmedabad, India</p>
          <p>📞 +91 9XXXXXXXXX</p>
          <p>✉️ info@edubridge.com</p>
        </div>
      </div>

      <hr />

      <p className="footer-copy">
        © 2025 EduBridge and All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
