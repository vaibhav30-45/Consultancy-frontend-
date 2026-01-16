import React from "react";

import "./Signup.css";
import studentImg from "../../../assets/image 22.png";
import logo from "../../../assets/Logo.png";

const Signup = () => {
  return ( 
    <div className="signup-container">
     <div className="signup-left">
      <div className="left-content">
        <h1>Create Your Account</h1>
        <p>Start your study abroad journey with EduBridge.</p>

       
      </div>
        <img className="student-img" src={studentImg} alt="Student" />
      </div>
      <div className="signup-right">
        <div className="signup-box">
          <div className="brand">
            <img src={logo} alt="logo" />
            <div>
              
            </div>
          </div>

          <h2>Sign Up</h2>
          <p className="subtitle">Create Your account</p>

          <label>Username</label>
          <input type="text" placeholder="Enter Your Name" />

          <label>Email</label>
          <input type="email" placeholder="Enter Your Email" />

          <label>Password</label>
          <div className="password-box">
            <input type="password" placeholder="Choose Your Password" />
            <span className="eye">👁</span>
          </div>

          <button className="signup-btn">Sign Up</button>

          <p className="login-link">
            Already have an account? <a href="/login">Sign in here</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
