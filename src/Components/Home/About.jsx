import React from "react";
import { Link } from "react-router-dom";



import "./About.css";
import img from "../../assets/about image.png"


const About = () => {
  return (
    <>
    <section className="about-section">

      <div className="about-header">
        <h2>About EduBridge</h2>
        <p>Guiding students towards global education opportunities</p>
      </div>
        
      <div className="about-content">
        {/* Left Content */}
        <div className="about-text">
          <h3>Who We Are</h3>
          <p>
            EduBridge is a trusted study abroad consultancy dedicated to helping
            students achieve their international education goals. We provide
            complete guidance — from choosing the right course and university
            to handling admissions, entrance requirements, and visa approval.
            Our personalized approach ensures that every student receives
            expert support at each step of their study abroad journey.
          </p>

          <Link to="/about">
  <button className="learn-btn">Learn More</button>
</Link>
        </div>

        {/* Right Image */}
        <div className="about-image">
          <img src={img} alt="Students Counselling"/>
        </div>
      </div>
    </section>
    
    </>
  );
};

export default About;
