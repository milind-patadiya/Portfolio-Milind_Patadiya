import React from 'react';
import { motion } from 'framer-motion';
import './Education.css';

const Education = () => {
  const educationData = [
    {
      degree: "B.Tech – Computer Engineering",
      institution: "Marwadi University, Rajkot",
      duration: "Expected: May 2027",
      grade: "Current CGPA: 6.87",
      accreditation: "NAAC A+"
    },
    {
      degree: "Diploma – Computer Engineering",
      institution: "Marwadi University, Rajkot",
      duration: "May 2024",
      grade: "CGPA: 7.78",
      accreditation: "NAAC A+"
    },
    {
      degree: "SSC (10th Grade)",
      institution: "Shree Sahyog Sarswati Vidyamandir, Anjar, Gujarat",
      duration: "May 2021",
      grade: "50%",
      accreditation: ""
    }
  ];

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          My <span>Education</span>
        </motion.h2>

        <div className="education-grid">
          {educationData.map((edu, index) => (
            <motion.div 
              className="education-card"
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="edu-duration">{edu.duration}</div>
              <h3 className="edu-degree">{edu.degree}</h3>
              <h4 className="edu-institution">{edu.institution}</h4>
              <div className="edu-details">
                <span className="edu-grade">{edu.grade}</span>
                {edu.accreditation && <span className="edu-accreditation">{edu.accreditation}</span>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
