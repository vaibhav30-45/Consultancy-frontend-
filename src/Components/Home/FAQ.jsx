import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react'; 
import './Faq.css';

const Faq = () => {
  
  const faqData = [
    {
      question: "What are the benefits of studying abroad?",
      answer: "Studying abroad offers exposure to global cultures, access to world-class education, enhanced career opportunities, and personal growth through independence."
    },
    {
      question: "What makes EduBridge the best study-abroad consultant in India?",
      answer: "EduBridge is a dedicated consulting agency with over 10+ years of experience. We have helped thousands of students achieve their dreams through personalized guidance, end-to-end support, and a commitment to student success."
    },
    {
      question: "How can EduBridge experts help me study abroad?",
      answer: "Our experts assist with university selection, application documentation (SOP/LOR), test preparation (IELTS/GRE), and complete visa processing."
    },
    {
      question: "How can I study abroad if I am financially weak?",
      answer: "We help students identify fully-funded scholarships, grants, and education loan options with low-interest rates to make their dreams affordable."
    },
    {
      question: "Why should I take expert guidance from EduBridge?",
      answer: "Expert guidance ensures a higher visa success rate, saves time in documentation, and helps you choose the best-fit university for your career path."
    },
    {
      question: "Can I study abroad for free?",
      answer: "While tuition fees vary, many countries like Germany offer low or no tuition fees at public universities. We also help apply for 100% scholarships."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <h2 className="faq-main-title">Frequently Asked Questions</h2>
        
        <div className="faq-accordion">
          {faqData.map((item, index) => (
            <div 
              key={index} 
              className={`faq-accordion-item ${activeIndex === index ? 'faq-active' : ''}`}
            >
              <div 
                className="faq-accordion-header" 
                onClick={() => toggleAccordion(index)}
              >
                <span className="faq-icon-box">
                  {activeIndex === index ? (
                    <Minus size={20} className="faq-orange-text" />
                  ) : (
                    <Plus size={20} className="faq-orange-text" />
                  )}
                </span>
                <h3>{item.question}</h3>
              </div>

              {activeIndex === index && (
                <div className="faq-accordion-body">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;