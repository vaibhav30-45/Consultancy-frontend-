import React from "react";
import { Link } from "react-router-dom";

import "./Courses.css";
import courseImg from "../../assets/hero.jpg";

const Courses = () => {
  return (
    <section className="courses">
      <h2 className="section-title">Top Courses</h2>

      <div className="courses-grid">
        {[1, 2, 3].map((i) => (
          <div className="course-card" key={i}>
            <img src={courseImg} alt="Course" className="course-img" />

            <div className="course-body">
              <div className="course-tags">
                <span className="tag beginner">BEGINNER</span>
                <span className="tag free">FREE</span>
              </div>

              <h3>International Education Pathway Program</h3>

              <hr />

              <div className="course-stats">
                <span>👥 351 Students</span>
                <span>📘 25 Lessons</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="courses-btn">
  <Link to="/Service">
    <button className="view-more">
      View Our Services <span>→</span>
    </button>
  </Link>
</div>

    </section>
  );
};

export default Courses;
