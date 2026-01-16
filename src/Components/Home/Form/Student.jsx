import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Student.css";

const Student = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    qualification: "",
    country: "",
    course: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    
    console.log("Student Form Data:", formData);

    
    navigate("/recommendations");
  };

  return (
    <section className="student-form-section">
      <div className="student-form-header">
        <h2>Student Info Form</h2>
        <p>Help us understand your academic background and preferences.</p>
      </div>

      <form className="student-form" onSubmit={handleSubmit}>
        <div className="student-form-grid">

          <div className="student-form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
            />
          </div>

          <div className="student-form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email address"
            />
          </div>

          <div className="student-form-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter mobile number"
            />
          </div>

          <div className="student-form-group">
            <label>Highest Qualification</label>
            <input
              type="text"
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              placeholder="Enter highest qualification"
            />
          </div>

          <div className="student-form-group">
            <label>Preferred Country</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              placeholder="Enter preferred country"
            />
          </div>

          <div className="student-form-group">
            <label>Preferred Course</label>
            <input
              type="text"
              name="course"
              value={formData.course}
              onChange={handleChange}
              placeholder="Enter preferred course"
            />
          </div>
        </div>

        <div className="student-form-group student-full-width">
          <label>Additional Notes</label>
          <textarea
            name="notes"
            className="student-form-textarea"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any additional information..."
          ></textarea>
        </div>

        <button type="submit" className="student-submit-btn">
          Submit & Get Recommendations
        </button>
      </form>
    </section>
  );
};

export default Student;
