import React from "react";
import { Link } from "react-router-dom";

import "./Services.css";
import { Users, CheckCircle } from "lucide-react";
import img from "../../../assets/it-img.jpg"
import imgg from "../../../assets/BBA.jpeg"
import ipp from "../../../assets/ipp.png"
import img1 from "../../../assets/bachelors's.png"
import d1 from "../../../assets/data-science.jpg"
import eng from "../../../assets/eng.jpg"
import pg from "../../../assets/pg.jpg"
const servicesData = [
  {
    id: 1,
    level: "Expert",
    price: "Free",
    title: "International Foundation Program",
    students: "1-on-1",
    lessons: "Guidance",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
  },
  {
    id: 2,
    level: "Expert",
    price: "Free",
    title: "Pre-Masters Program",
    students: "Top Universities",
    lessons: "Career Focused",
    image:pg,
  },
  {
    id: 3,
    level: "Expert",
    price: "Free",
    title: "Pre-Bachelor Program",
    students: "High Success",
    lessons: "End-to-End",
    image: img1,
  },
  {
    id: 3,
    level: "Expert",
    price: "Free",
    title: "International Education Pathway Program",
    students: "High Success",
    lessons: "End-to-End",
    image:ipp,
  },
  {
    id: 3,
    level: "Expert",
    price: "Free",
    title: "Bachelor in Computer Science / IT",
    students: "High Success",
    lessons: "End-to-End",
    image: img
  },
  {
    id: 3,
    level: "Expert",
    price: "Free",
    title: "Bachelor in Business Administration (BBA)",
    students: "High Success",
    lessons: "End-to-End",
    image: imgg,
  },
  {
    id: 3,
    level: "Expert",
    price: "Free",
    title: "Master in Computer Science / Data Science",
    students: "High Success",
    lessons: "End-to-End",
    image:d1,
  },
  {
    id: 3,
    level: "Expert",
    price: "Free",
    title: "Master in Engineering",
    students: "High Success",
    lessons: "End-to-End",
    image:eng,
  },
];

const Services = () => {
  return (
    <section className="services-section">
      <h2 className="section-title">Our Courses</h2>

      <div className="services-grid">
        {servicesData.map((service) => (
          <div className="service-card" key={service.id}>
            <img src={service.image} alt="service" />

            <div className="service-content">
              <div className="badge-row">
                <span className="badge level">{service.level}</span>
                <span className="badge free">{service.price}</span>
              </div>

              <h3>{service.title}</h3>

              <div className="service-meta">
                <span>
                  <Users size={16} /> {service.students}
                </span>
                <span>
                  <CheckCircle size={16} /> {service.lessons}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

     <div className="view-more">
  <Link to="/stududent-info">
    <button>Apply Now →</button>
  </Link>
</div>

    </section>
  );
};

export default Services;
