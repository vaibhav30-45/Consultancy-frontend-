import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const reviews = [
    { id: 1, name: "Sneha Reddy", uni: "University of Glasgow", text: "EduBridge helped me secure a scholarship for my Master's in the UK. Their guidance is unmatched!" },
    { id: 2, name: "Varun Joshi", uni: "Lawrence Tech", text: "The team assisted me with SOPs and visa applications. Now I’m living my dream in London." },
    { id: 3, name: "Aman Gupta", uni: "U of Toronto", text: "Excellent guidance for Canada visa. They made the complex documentation part look so easy." },
    { id: 4, name: "Priya Singh", uni: "Monash University", text: "Professional counselors who know exactly what the Australian embassy looks for." },
    { id: 5, name: "Rahul Verma", uni: "TU Munich", text: "Got full support for my Germany student visa and language requirements. Best service!" },
    { id: 6, name: "Ananya Iyer", uni: "U of Sydney", text: "Their mock interviews were extremely helpful for my confidence during the visa process." },
    { id: 7, name: "Ishaan Mehta", uni: "Arizona State", text: "USA visa process is tough, but I cleared my interview in one go. Truly experts." },
    { id: 8, name: "Kritika Roy", uni: "Dublin City Uni", text: "I appreciate their transparency. They provide honest feedback on university selections." },
    { id: 9, name: "Sahil Khan", uni: "U of Auckland", text: "From IELTS to pre-departure, EduBridge was with me at every single step." }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 6000); // 6 Seconds
    return () => clearInterval(timer);
  }, [reviews.length]);

  
  const getVisibleCards = () => {
    const len = reviews.length;
    const left = (currentIndex - 1 + len) % len;
    const center = currentIndex;
    const right = (currentIndex + 1) % len;
    return [
      { ...reviews[left], pos: 'nails-left-card' },
      { ...reviews[center], pos: 'nails-center-card' },
      { ...reviews[right], pos: 'nails-right-card' }
    ];
  };

  return (
    <section className="nails-testi-section">
      <div className="nails-testi-header">
        <h2 className="nails-orange-text">What Our Students Say</h2>
        <p>Real stories from our successful global scholars</p>
      </div>

      <div className="nails-carousel-container">
        {getVisibleCards().map((item) => (
          <div key={item.id} className={`nails-testi-card-wrapper ${item.pos}`}>
            <div className="nails-testi-card">
              <div className="nails-card-header">
                <div className="nails-stars">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#ff6600" color="#ff6600" />)}
                </div>
                <div className="nails-google-text">Google</div>
              </div>
              <Quote className="nails-quote-icon" size={24} />
              <p className="nails-review-text">{item.text}</p>
              <div className="nails-user-profile">
                <div className="nails-avatar">{item.name[0]}</div>
                <div>
                  <h4>{item.name}</h4>
                  <span>{item.uni}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="nails-dots-container">
        {reviews.map((_, i) => (
          <span 
            key={i} 
            className={`nails-dot ${currentIndex === i ? 'nails-active' : ''}`}
            onClick={() => setCurrentIndex(i)}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;