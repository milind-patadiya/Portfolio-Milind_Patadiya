import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p 
            className="greeting"
            variants={itemVariants}
          >
            Hi, my name is
          </motion.p>
          
          <motion.h1 variants={itemVariants}>
            Milind Patadiya.
          </motion.h1>
          
          <motion.h2 variants={itemVariants}>
            I build things for the web and mobile.
          </motion.h2>
          
          <motion.p 
            className="hero-desc"
            variants={itemVariants}
          >
            I'm a Computer Engineering Student and Full-Stack & Flutter Developer. 
            I specialize in building exceptional digital experiences, combining clean UI/UX with robust engineering.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            variants={itemVariants}
          >
            <motion.a 
              href="#contact" 
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me <FiMail />
            </motion.a>
            <motion.a 
              href="/resume/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-outline"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.1)" }}
              whileTap={{ scale: 0.95 }}
            >
              Download Resume <FiDownload />
            </motion.a>
          </motion.div>

          <motion.div 
            className="hero-socials"
            variants={itemVariants}
          >
            <motion.a 
              href="https://github.com/milind-patadiya" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: "var(--accent-color)" }}
              whileTap={{ scale: 0.9 }}
            >
              <FiGithub size={24} />
            </motion.a>
            <motion.a 
              href="https://linkedin.com/in/" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: "var(--accent-color)" }}
              whileTap={{ scale: 0.9 }}
            >
              <FiLinkedin size={24} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
