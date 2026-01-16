import React from "react";
import "./About.css";
import { Target, Star, Smile, Link as LinkIcon } from "lucide-react";
import { Link } from "react-router-dom";
import img from "../../../assets/About image.png";
import imgg from "../../../assets/Faculty.jpg"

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
            complete guidance — from choosing the right course and university to
            handling admissions, entrance requirements, and visa approval. Our
            personalized approach ensures that every student receives expert
            support at each step of their study abroad journey.
          </p>
        </div>

        {/* Right Image */}
        <div className="about-image">
          <img src={img} alt="Students Counselling" />
        </div>
      </div>
    </section>
     <section className="mission-section">
    
       <section className="our-story">
      <div className="container">
        <div className="story-wrapper">
          
          {/* Left Content */}
          <div className="story-content">
            <h2 className="story-title">Our Story</h2>
            <h4 className="story-subtitle">
              Bridging the Gap Between Ambition and Global Education
            </h4>

            <p>
             EduBridge was founded to make international education transparent and accessible for ambitious students in India. We bridge the gap between students and global opportunities by providing trusted guidance beyond admissions—helping build long-term international careers.
            </p>

            <p>
              With partnerships across 1,500+ top universities in the USA, UK, Canada, Australia, and Europe, we offer personalized counseling, scholarship support, and high visa success rates. At EduBridge, we walk with you at every step, turning global dreams into reality.
            </p>
          </div>

          {/* Right Image */}
          <div className="story-image">
            <img src={imgg} alt="Our Story - EduBridge" />
          </div>

        </div>
      </div>
    </section>

        {/* Mission Content Section */}
        <div className="mission-body">
          <h2 className="mission-title">Our Mission</h2>
          <p className="mission-intro">
            Our mission is simple – to be the <strong>Best Study Abroad Consulting NGO in India</strong> by making your study abroad journey smooth, successful, and stress-free. Here’s how we do it:
          </p>

          <div className="mission-features">
            <div className="mission-item">
              <Target className="mission-icon" size={28} />
              <div>
                <h4>Guidance You Can Trust</h4>
                <p>We offer expert counseling that’s personalized just for you, helping you make the right choices every step of the way.</p>
              </div>
            </div>

            <div className="mission-item">
              <Star className="mission-icon" size={28} />
              <div>
                <h4>Turning Dreams into Reality</h4>
                <p>We’re proud to have helped thousands of students secure admissions at their dream universities, and we’re here to do the same for you.</p>
              </div>
            </div>

            <div className="mission-item">
              <Smile className="mission-icon" size={28} />
              <div>
                <h4>Stress-Free Experience</h4>
                <p>From filling out applications to sorting out visas, we take care of it all so you can focus on your goals.</p>
              </div>
            </div>

            <div className="mission-item">
              <LinkIcon className="mission-icon" size={28} />
              <div>
                <h4>Building Lifelong Connections</h4>
                <p>We’re more than just consultants – we’re your partners on this journey. Our support doesn’t end with placements; we’re here for you long after that too.</p>
              </div>
            </div>
          
        </div>
 
        {/* Call to Action Button */}
        <div className="mission-footer">
          <button className="mission-cta-button">Book Free Counselling Today</button>
        </div>

      </div>
    </section>
     
    </>
  );
};

export default About;
