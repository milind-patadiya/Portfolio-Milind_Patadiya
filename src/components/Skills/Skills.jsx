import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap"]
    },
    {
      title: "Backend",
      skills: ["PHP", "Node.js", "Express.js", "ASP.NET MVC", ".NET Core"]
    },
    {
      title: "Mobile",
      skills: ["Flutter", "Dart", "Kotlin"]
    },
    {
      title: "Database",
      skills: ["MySQL", "MongoDB", "phpMyAdmin"]
    },
    {
      title: "Programming",
      skills: ["C", "C++", "Java", "Python"]
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Android Studio", "Figma", "Canva"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } }
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          My <span>Skills</span>
        </motion.h2>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div 
              className="skill-card"
              key={index}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)", borderColor: "var(--accent-color)" }}
            >
              <h3>{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, i) => (
                  <motion.span 
                    key={i} 
                    className="skill-tag"
                    variants={itemVariants}
                    whileHover={{ scale: 1.1, backgroundColor: "var(--accent-color)", color: "#fff", borderColor: "var(--accent-color)" }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
