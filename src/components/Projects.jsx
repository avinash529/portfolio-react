import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode, FaCheck } from 'react-icons/fa';
import './Projects.css';

const projects = [
  {
    id: 'mini-erp',
    title: 'Mini ERP',
    description:
      'A Laravel application for inventory and purchase order workflows, supported by a Sanctum-secured REST API.',
    features: [
      'Inventory and low-stock tracking',
      'Purchase orders with receiving and stock updates',
      'REST API, authentication, and backend tests',
    ],
    tags: ['PHP', 'Laravel', 'MySQL', 'REST API'],
    github: 'https://github.com/avinash529/mini-erp',
    color: '#38bdf8',
  },
  {
    id: 'product-mart',
    title: 'Product Mart',
    description:
      'A hotel supply marketplace with a Django REST backend and a Flutter Android application.',
    features: [
      'Backend API development',
      'Authentication and role-based permissions',
      'MySQL data layer and Flutter app integration',
      'AWS deployment preparation',
    ],
    tags: ['Python', 'Django', 'Django REST Framework', 'MySQL', 'Flutter'],
    color: '#a855f7',
  },
  {
    id: 'spice-basket',
    title: 'Spice Basket',
    description:
      'A Laravel e-commerce storefront with product, customer, and order workflows for a Kerala spices business.',
    features: [
      'Product catalogue and administration',
      'Shopping cart, checkout, and order management',
      'Database-backed customer and inventory flows',
    ],
    tags: ['Laravel', 'Blade', 'MySQL', 'E-commerce'],
    github: 'https://github.com/avinash529/spice-basket',
    color: '#f59e0b',
  },
  {
    id: 'lead-management',
    title: 'Lead Management System',
    description:
      'A Laravel application for managing leads, access roles, reporting, and status history.',
    features: [
      'Authentication and admin/user roles',
      'Lead workflows, filtering, and history',
      'Excel import/export and dashboard reporting',
    ],
    tags: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
    github: 'https://github.com/avinash529/lead-management',
    color: '#f43f5e',
  },
  {
    id: 'mistygo',
    title: 'MistyGo',
    description:
      'An ongoing application project involving Django backend services and a Flutter Android application.',
    features: [
      'Backend development and API integration',
      'Android application development',
      'Application release and deployment work',
    ],
    tags: ['Django', 'Flutter', 'MySQL'],
    status: 'In progress',
    color: '#10b981',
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
          <FaCode size={10} /> Selected project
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

      {project.github && (
        <div className="space-project-card__footer">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="space-project-card__link-btn">
            <FaGithub /> <span>View on GitHub</span> <FaExternalLinkAlt size={11} />
          </a>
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
          <h2 className="space-projects__title">
            Featured <span className="space-projects__title-gradient">Projects</span>
          </h2>
          <p className="space-projects__subtitle">
            A focused selection of backend and full-stack work, with implemented features and verified repository links where available.
          </p>
        </motion.div>

        <div className="space-projects__grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
