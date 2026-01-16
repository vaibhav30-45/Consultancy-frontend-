import React from "react";
import "./Universities.css";
import uniImg from "../../assets/Rectangle.png";

const Universities = () => {
  return (
    <section className="universities">
      <h2 className="section-title">Top Universities</h2>

      <div className="uni-grid">
        {[1, 2, 3, 4].map((i) => (
          <div className="uni-card" key={i}>
            <img src={uniImg} alt="University" className="uni-img" />

            <div className="uni-content">
              <h3>University of Toronto</h3>

              <div className="uni-location">
                🌍 <span>Canada</span>
              </div>

              <ul className="uni-services">
                <li>👤 Admissions Support</li>
                <li>🎓 Course Guidance</li>
                <li>🛂 Visa Assistance</li>
              </ul>

              <a href="#" className="uni-link">
                View University <span>→</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Universities;
