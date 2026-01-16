import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";
import heroImg from "../../assets/Home image.png"; 

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* LEFT CONTENT */}
        <div className="hero-left">
          <h1>
            Your Global Education <br /> Journey Starts Here
          </h1>

          <p>
            We help students choose the right university, course,
            entrance exams, and guide them till visa approval.
          </p>

          <Link to="/study-form">
  <button className="hero-btn">Start Your Study</button>
</Link>

          <div className="hero-cards">
            <div className="hero-card">
              <span>🎓</span>
              <p>Biggest Online<br />Learning Platform</p>
            </div>

            <div className="hero-card">
              <span>📘</span>
              <p>2k+ Total<br />Online Courses</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-right">
          <div className="floating-badge">
            👨‍🎓 200k+ Students <br /> Learn Daily
          </div>

          <div className="bg-shape"></div>
          <img src={heroImg} alt="student" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
