import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import './Achievements.css';

const Achievements = () => {
  const achievements = [
    {
      title: "WebHorizon Technical Competition",
      category: "Competition Participation",
      description: "Active participant in the WebHorizon Technical Competition at Marwadi University, showcasing web development skills and problem-solving abilities."
    }
    // More achievements can be added here
  ];

  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          My <span>Achievements</span>
        </motion.h2>

        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <motion.div 
              className="achievement-card"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="achievement-icon">
                <FiStar size={24} />
              </div>
              <div className="achievement-content">
                <span className="achievement-category">{achievement.category}</span>
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-desc">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
