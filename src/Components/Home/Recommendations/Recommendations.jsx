import React from "react";
import { useNavigate } from "react-router-dom";
import "./Recommendations.css";

const Recommendations = () => {
  const navigate = useNavigate();

  return (
    <section className="recommend-section">
      <h1>Based on your profile, here are the best options for you</h1>
      <p className="subtitle">
        Choose one service to continue your study abroad journey
      </p>

      <div className="card-container">
        {/* Card 1 */}
        <div className="card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/167/167707.png"
            alt="University"
          />
          <h3>Suitable Universities & Courses</h3>
          <p>
            Universities and courses matched to your academic profile.
          </p>
          <button
            className="btn-primary"
            onClick={() => navigate("/universities")}
          >
            View Options
          </button>
        </div>

        {/* Card 2 */}
        <div className="card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2583/2583344.png"
            alt="Scholarship"
          />
          <h3>Entrance Exam & Scholarship</h3>
          <p>
            Check required exams and available scholarship options.
          </p>
          <button
            className="btn-primary"
            onClick={() => navigate("/exams-scholarship")}
          >
            View Details
          </button>
        </div>

        {/* Card 3 */}
        <div className="card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1256/1256650.png"
            alt="Counseling"
          />
          <h3>One-to-One Counseling</h3>
          <p>
            Talk directly with our expert study abroad counselors.
          </p>
          <button
            className="btn-orange"
            onClick={() => navigate("/counseling-form")}
          >
            Book Session
          </button>
        </div>
      </div>
    </section>
  );
};

export default Recommendations;
