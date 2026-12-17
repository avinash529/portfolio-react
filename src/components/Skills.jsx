import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSparkles } from 'react-icons/hi2';
import './Skills.css';

const categories = ['All', 'Backend', 'Frontend', 'Database', 'Tools & Deployment', 'Mobile'];

const skillsData = [
  { name: 'PHP', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg', highlight: true },
  { name: 'Laravel', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg', highlight: true },
  { name: 'CodeIgniter', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/codeigniter/codeigniter-plain.svg', highlight: true },
  { name: 'Python', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'Django', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg' },
  { name: 'Django REST Framework', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg' },
  { name: 'REST APIs', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swagger/swagger-original.svg' },
  { name: 'JavaScript', category: 'Frontend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'React', category: 'Frontend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'HTML', category: 'Frontend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS', category: 'Frontend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'Bootstrap', category: 'Frontend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg' },
  { name: 'MySQL', category: 'Database', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg', highlight: true },
  { name: 'Microsoft SQL Server', category: 'Database', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg' },
  { name: 'SQLite', category: 'Database', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg' },
  { name: 'Git', category: 'Tools & Deployment', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { name: 'GitHub', category: 'Tools & Deployment', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
  { name: 'Postman', category: 'Tools & Deployment', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
  { name: 'AWS EC2', category: 'Tools & Deployment', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'Linux', category: 'Tools & Deployment', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
  { name: 'Flutter', category: 'Mobile', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },
];

const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filteredSkills =
    activeTab === 'All'
      ? skillsData
      : skillsData.filter((s) => s.category === activeTab);

  return (
    <section className="space-skills" id="skills">
      {/* Background Nebula Warp Video */}
      <div className="space-skills__video-bg">
        <video
          className="space-skills__video"
          preload="none"
          playsInline
          loop
          muted
          autoPlay
        >
          <source src="/videos/skills-bg.webm" type="video/webm" />
        </video>
        <div className="space-skills__video-fade" />
      </div>

      <div className="space-skills__container">
        {/* Header Pill */}
        <motion.div
          className="space-skills__pill-wrapper"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="space-skills__welcome-box">
            <HiSparkles className="space-skills__welcome-icon" />
            <span className="space-skills__welcome-text">
              Backend-focused, full-stack experience
            </span>
          </div>
        </motion.div>

        {/* Section Heading */}
        <motion.h2
          className="space-skills__title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Tools for{' '}
          <span className="space-skills__title-gradient">building web and mobile apps.</span>
        </motion.h2>

        <motion.p
          className="space-skills__subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          Core PHP and Laravel experience, supported by practical full-stack work across web, APIs, databases, and mobile.
        </motion.p>

        {/* Category Filters */}
        <motion.div
          className="space-skills__tabs"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              className={`space-skills__tab-btn ${
                activeTab === cat ? 'space-skills__tab-btn--active' : ''
              }`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* 3D Interactive Skills Grid */}
        <motion.div className="space-skills__grid" layout>
          <AnimatePresence>
            {filteredSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                className={`space-skill-card ${
                  skill.highlight ? 'space-skill-card--highlight' : ''
                }`}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
                whileHover={{
                  y: -8,
                  rotateX: 8,
                  rotateY: -8,
                  transition: { duration: 0.2 },
                }}
              >
                <div className="space-skill-card__glow" />
                <div className="space-skill-card__icon-wrap">
                  <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    className="space-skill-card__logo"
                    loading="lazy"
                  />
                </div>
                <h3 className="space-skill-card__name">{skill.name}</h3>
                <div className="space-skill-card__badge">{skill.category}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
