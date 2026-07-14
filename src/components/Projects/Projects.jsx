import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "GitaGuide – Path",
      type: "Flutter App",
      description: "A cross-platform mobile UI for Bhagavad Gita content featuring chapter/verse browsing with clean, readable layouts. Implemented custom Flutter widgets for consistent visual identity across Android and iOS.",
      tech: ["Flutter", "Dart"],
      github: "https://github.com/milind-patadiya/gitaguide_project",
      live: "#"
    },
    {
      title: "CEMS – College Event Management Portal",
      type: "Full-Stack Web App",
      description: "End-to-end UI covering admin dashboard, registration flows, and participant views. Features event creation, tracking, and streamlined communication.",
      tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
      github: "https://github.com/milind-patadiya/CEMS-College-Event-Management-Portal",
      live: "#"
    },
    {
      title: "Smart Expense Splitter",
      type: "Full-Stack Web App",
      description: "A group expense UI with automatic balance calculation, transaction history, and clear data presentation. Focused on minimal-clutter design.",
      tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
      github: "https://github.com/milind-patadiya/smart-expense-splitter",
      live: "#"
    },
    {
      title: "Student Budget Management System",
      type: "Full-Stack Web App",
      description: "Data-driven personal finance dashboard with category-based expense views, budget alerts, and visual summaries.",
      tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
      github: "https://github.com/milind-patadiya/student-budget-system",
      live: "#"
    },
    {
      title: "Snakes and Ladders App",
      type: "Android App",
      description: "Two-player Android Snakes and Ladders game with dice rolls and automatic movement. Complete game logic and board UI built natively without external libraries.",
      tech: ["Kotlin", "Android Studio"],
      github: "#",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Featured <span>Projects</span>
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              className="project-card"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="project-content">
                <p className="project-type">{project.type}</p>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                
                <ul className="project-tech">
                  {project.tech.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>

                <div className="project-links">
                  <motion.a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    title="GitHub Repository"
                    whileHover={{ scale: 1.2, color: "var(--accent-color)" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FiGithub size={22} />
                  </motion.a>
                  {project.live !== "#" && (
                    <motion.a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      title="Live Demo"
                      whileHover={{ scale: 1.2, color: "var(--accent-color)" }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FiExternalLink size={22} />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
