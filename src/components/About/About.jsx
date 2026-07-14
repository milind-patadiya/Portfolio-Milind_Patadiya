import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About <span>Me</span>
        </motion.h2>

        <div className="about-content">
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p>
              Hello! I'm Milind Patadiya, a B.Tech Computer Engineering student (graduating 2027) at Marwadi University with a strong passion for building responsive, visually appealing, and high-performance digital experiences.
            </p>
            <p>
              My journey in software development involves hands-on full-stack web development experience using React, JavaScript, PHP, MySQL, and modern frontend tools. I also specialize in cross-platform mobile development with Flutter and Kotlin.
            </p>
            <p>
              I am highly dedicated to creating clean, user-centric interfaces with strict attention to visual consistency, typography, and layout systems. I enjoy bringing ideas to life in the browser and on mobile devices.
            </p>
            
            <div className="about-stats">
              <div className="stat-box">
                <h3>6.87</h3>
                <p>B.Tech CGPA</p>
              </div>
              <div className="stat-box">
                <h3>7.78</h3>
                <p>Diploma CGPA</p>
              </div>
              <div className="stat-box">
                <h3>5+</h3>
                <p>Projects</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="about-image-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="about-image">
              <img src="/images/profile.png" alt="Milind Patadiya" className="profile-img" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
