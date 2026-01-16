import React from 'react';
import { Users, GraduationCap, Trophy, Globe, FileCheck, CheckCircle2 } from 'lucide-react';
import img from "../../assets/Faculty.jpg"
import './Why.css';

const Why = () => {
   
  const stats = [
    { number: "1500+", label: "Partner Universities", icon: <GraduationCap size={60} /> },
    { number: "500+", label: "Students Annually", icon: <Users size={60} /> },
    { number: "20+", label: "Years of Expertise", icon: <Trophy size={60} /> },
    { number: "100,000+", label: "Study Abroad Courses", icon: <Globe size={60} /> },
    { number: "98%", label: "Visa Success Rate", icon: <FileCheck size={60} /> }
  ];

  return (
    <section className="why-choose-us-wrapper">
      <div className="why-container">
        <h2 className="why-main-title">Why Choose Us for Your Study Abroad Journey?</h2>

        {/* Stats Section */}
        <div className="why-stats-grid">
          {stats.map((stat, index) => (
            <div className="why-stat-card" key={index}>
              <div className="why-icon-wrapper-orange">{stat.icon}</div>
              <div className="why-stat-number">{stat.number}</div>
              <div className="why-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Content Section */}
        <div className="why-content-layout">
          {/* Left: Features List */}
          <div className="why-features-container">
            <h3 className="why-section-subtitle">Features list</h3>
            
            <div className="why-feature-item">
              <div className="why-feature-header">
                <CheckCircle2 className="why-orange-text" size={24} />
                <h4>End-to-End Guidance</h4>
              </div>
              <p>From course selection, university shortlisting to visa application and career support.</p>
            </div>

            <div className="why-feature-item">
              <div className="why-feature-header">
                <CheckCircle2 className="why-orange-text" size={24} />
                <h4>100% Personalized Counseling</h4>
              </div>
              <p>We listen, we understand, and guide you to top-ranked universities with scholarship support.</p>
            </div>

            <div className="why-feature-item">
              <div className="why-feature-header">
                <CheckCircle2 className="why-orange-text" size={24} />
                <h4>Trusted Network of Universities</h4>
              </div>
              <p>Access to over 1000+ top-ranked universities worldwide across the globe.</p>
            </div>

            <div className="why-feature-item">
              <div className="why-feature-header">
                <CheckCircle2 className="why-orange-text" size={24} />
                <h4>Proven Track Record</h4>
              </div>
              <p>Our students are now successfully studying in top universities across the globe.</p>
            </div>
          </div>

          {/* Right: Team Image Section */}
          <div className="why-team-highlight">
            <div className="why-team-box-inner">
              <h3>Our Expert Team</h3>
              <div className="why-image-frame">
                
                <img 
                  src={img} 
                  alt="Team of experts" 
                />
              </div>
              <p className="why-team-caption">Meet our team of top overseas education consultants in India.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Why;