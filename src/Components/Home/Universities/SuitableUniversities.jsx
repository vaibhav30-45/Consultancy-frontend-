import React from "react";
import "./SuitableUniversities.css";
import uniImg from "../../../assets/universities.png";

const universities = Array(6).fill({
  name: "University of Toronto",
  location: "Canada · Toronto",
  courses: "MBA, Computer Science, Data Analytics",
  tags: ["STEM", "Business", "Engineering"],
});

const SuitableUniversities = () => {
  return (
    <section className="suitable-page">
      {/* Header */}
      <div className="suitable-header">
        <h1>Suitable Universities & Courses</h1>
        <p>Universities and courses matched to your academic profile</p>
      </div>

      {/* Cards */}
      <div className="university-grid">
        {universities.map((uni, index) => (
          <div className="university-card" key={index}>
            <img src={uniImg} alt="University" />

            <h3>{uni.name}</h3>

            <p className="location">
              <span>📍</span> {uni.location}
            </p>

            <hr />

            <p className="popular">
              <strong>Popular Courses:</strong>
              <br />
              {uni.courses}
            </p>

            <div className="tags">
              {uni.tags.map((tag, i) => (
                <span key={i}>{tag}</span>
              ))}
            </div>

            <button className="view-btn">View Courses</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SuitableUniversities;
