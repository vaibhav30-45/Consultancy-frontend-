import React from "react";
import { Link } from "react-router-dom";
import "./Login.css";

import studentImg from "../../../assets/image 22.png";
import logo from "../../../assets/Logo.png";

const Login = () => {
  return (
    <div className="login-container">
      {/* LEFT */}
      <div className="login-left">
        <div className="left-content">
          <h1>Welcome Back</h1>
          <p>
            Log in to continue your study abroad journey <br />
            with EduBridge.
          </p>
        </div>

        {/* IMAGE (SAME AS SIGNUP) */}
        <img src={studentImg} alt="Student" className="student-img" />
      </div>

      {/* RIGHT */}
      <div className="login-right">
        <div className="login-box">
          <div className="brand">
            <img src={logo} alt="logo" />
          </div>

          <h2>Log in</h2>
          <p className="subtitle">
            Welcome back! Please enter your detail.
          </p>

          <label>Email</label>
          <input type="email" placeholder="Enter your Email" />

          <label>Password</label>
          <div className="password-box">
            <input type="password" placeholder="Enter Your Password" />
            <span className="eye">👁</span>
          </div>

          <div className="options">
            <label>
              <input type="checkbox" /> Remember Me
            </label>
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <button className="login-btn">Sign in</button>

          <p className="signup">
            Don’t have an account? <Link to="/signup">Sign up here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
