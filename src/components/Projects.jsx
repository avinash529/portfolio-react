import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode, FaCheck } from 'react-icons/fa';
import './Projects.css';

const projects = [
  {
    id: 'lead-management',
    title: 'Lead Management',
    description: 'A Laravel and Blade web application for tracking and managing leads.',
    features: [
      'Lead tracking workflows',
    ],
    tags: ['PHP', 'Laravel', 'Blade'],
    github: 'https://github.com/avinash529/lead-management',
    color: '#38bdf8',
  },
  {
    id: 'ncc-nss-cadet-management',
    title: 'NCC & NSS Cadet Management',
    description: 'A Django application for managing college cadet records and activities.',
    features: [
      'Cadet records and announcements',
      'Activities and training management',
    ],
    tags: ['Python', 'Django'],
    color: '#a855f7',
  },
  {
    id: 'farm-management',
    title: 'Farm Management',
    description: 'A Django application for coordinating farm operations and resources.',
    features: [
      'Crop and livestock management',
      'Inventory, field mapping, and resource allocation',
    ],
    tags: ['Python', 'Django'],
    color: '#f59e0b',
  },
  {
    id: 'quiz-app',
    title: 'Quiz App',
    description: 'A Laravel quiz application listed in the CV as an additional GitHub project.',
    features: [
      'Laravel web application',
    ],
    tags: ['PHP', 'Laravel'],
    github: 'https://github.com/avinash529/quiz-app',
    color: '#f43f5e',
  },
  {
    id: 'blog-app',
    title: 'Blog App',
    description: 'A Laravel blog application listed in the CV as an additional GitHub project.',
    features: [
      'Laravel web application',
    ],
    tags: ['PHP', 'Laravel'],
    github: 'https://github.com/avinash529/blog-app',
    color: '#10b981',
  },
];

const companyProjects = [
  {
    company: 'Yuyi Technology and Management Services Pvt. Ltd.',
    period: 'Nov 2024 – Aug 2025',
    color: '#818cf8',
    projects: [
      {
        id: 'jobstars-dashboard',
        title: 'Jobstars Administrative Dashboard',
        description: 'An admin dashboard used by HR and recruitment teams to manage candidates and invoices.',
        features: ['Built candidate and invoice management modules', 'Implemented CRUD workflows, reporting and role-based access', 'Added dynamic forms and optimised slow database queries'],
        tags: ['CodeIgniter 4', 'MySQL', 'Bootstrap 5', 'Linux'],
      },
    ],
  },
  {
    company: 'Megatrend Knowledge Management Systems',
    period: 'Apr 2022 – Oct 2024',
    color: '#a855f7',
    projects: [
      {
        id: 'will-system',
        title: 'Will System',
        description: 'A web based Will Management System covering users, documents, beneficiaries and workflow management.',
        features: ['Developed and maintained core management workflows', 'Designed and tuned MS SQL Server schemas', 'Built reusable MVC components and collaborated with analysts and QA'],
        tags: ['PHP', 'CodeIgniter 4', 'MS SQL Server', 'Bootstrap', 'jQuery'],
      },
      {
        id: 'elms',
        title: 'ELMS · Spices Board of India',
        description: 'Laboratory testing software used by registered exporters and institutions.',
        features: ['Worked on the platform from June to August 2022'],
        tags: ['PHP', 'CodeIgniter 3', 'MySQL', 'Bootstrap'],
      },
      {
        id: 'farelabs',
        title: 'FARELABS',
        description: 'A project involving application development and database work.',
        features: ['Contributed to application development and database work'],
        tags: ['PHP', 'CodeIgniter 4', 'MS SQL Server', 'Bootstrap'],
      },
    ],
  },
];
function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="space-project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
    >
      <div
        className="space-project-card__glow"
        style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
      />

      <div className="space-project-card__header">
        <span className="space-project-card__type-badge" style={{ borderColor: project.color, color: project.color }}>
          <FaCode size={10} aria-hidden="true" /> <span>Selected project</span>
        </span>
        {project.status && (
          <span className={`space-project-card__status ${project.status === 'In progress' ? 'space-project-card__status--active' : ''}`}>
            {project.status}
          </span>
        )}
      </div>

      <h3 className="space-project-card__title">{project.title}</h3>
      <p className="space-project-card__desc">{project.description}</p>

      <ul className="space-project-card__features">
        {project.features.map((feature) => (
          <li key={feature}>
            <FaCheck aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="space-project-card__tags" aria-label="Technologies">
        {project.tags.map((tag) => (
          <span key={tag} className="space-project-card__tag">{tag}</span>
        ))}
      </div>

      {(project.github || project.website) && (
        <div className="space-project-card__footer">
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="space-project-card__link-btn">
            <FaGithub aria-hidden="true" /> <span>GitHub</span> <FaExternalLinkAlt size={11} aria-hidden="true" />
          </a>}
          {project.website && <a href={project.website} target="_blank" rel="noopener noreferrer" className="space-project-card__link-btn">
            <FaExternalLinkAlt aria-hidden="true" /> <span>Live website</span> <FaExternalLinkAlt size={11} aria-hidden="true" />
          </a>}
        </div>
      )}
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section className="space-projects" id="projects">
      <div className="space-projects__container">
        <motion.div
          className="space-projects__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="space-projects__pill">Selected Work</span>
          <h2 className="space-projects__title">Projects <span className="space-projects__title-gradient">I’ve Worked On</span></h2>
          <p className="space-projects__subtitle">Projects from my Yuyi and Megatrend roles, followed by freelance and personal work.</p>
        </motion.div>

        <section className="space-work-group" aria-labelledby="experience-heading">
          <div className="space-work-group__heading">
            <span className="space-work-group__eyebrow">Professional projects</span>
            <h3 id="experience-heading">Projects by employer</h3>
          </div>
          {companyProjects.map((group) => <div className="space-company-projects" key={group.company}><div className="space-company-projects__heading"><h4>{group.company}</h4><span>{group.period}</span></div><div className="space-projects__grid">{group.projects.map((project, index) => <ProjectCard key={project.id} project={{ ...project, color: group.color }} index={index} />)}</div></div>)}
        </section>
        <section className="space-work-group" aria-labelledby="freelance-heading">
          <div className="space-work-group__heading">
            <span className="space-work-group__eyebrow">Client work</span>
            <h3 id="freelance-heading">Freelance projects</h3>
            <p>Ongoing full-stack product development and client storefront work.</p>
          </div>
          <div className="space-projects__grid">
            <ProjectCard project={{ id: 'mistygo', title: 'MistyGo · Hotel Supply & Food Marketplace', description: 'Ongoing multi-platform marketplace for hotels, restaurants, suppliers and delivery staff, with a Django REST API, Flutter mobile app and React website.', features: ['JWT authentication and role access for Superadmin, Admin, Delivery and Hotel users', 'Product catalogue, inventory, cart and checkout', 'Order and delivery workflows with Razorpay payment status tracking'], tags: ['Django REST Framework', 'Flutter', 'React', 'MySQL', 'Razorpay'], status: 'Ongoing', github: 'https://github.com/dataforgeailabs-ai/Product_Mart/tree/live', website: 'https://mistygo.vercel.app/', color: '#10b981' }} index={0} />
            <ProjectCard project={{ id: 'spice-basket', title: 'Spice Basket', description: 'A heritage-style branded spice storefront for a family farm in Idukki.', features: ['Branded storefront for a family farm', 'Laravel and Blade implementation'], tags: ['Laravel', 'Blade'], github: 'https://github.com/avinash529/spice-basket', color: '#f59e0b' }} index={1} />
          </div>
        </section>

        <section className="space-work-group" aria-labelledby="personal-heading">
          <div className="space-work-group__heading">
            <span className="space-work-group__eyebrow">Independent builds</span>
            <h3 id="personal-heading">Personal projects</h3>
          </div>
          <div className="space-projects__grid">
            {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
          </div>
        </section>
      </div>
    </section>
  );
}

