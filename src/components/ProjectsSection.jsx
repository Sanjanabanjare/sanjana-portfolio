import { useState } from 'react';
import GitHubActivity from './GitHubActivity';

const projects = [
  { id: '01', title: 'EduVerse 3D – Immersive Virtual Learning Platform', badge: 'FEATURED · ACTIVE PROJECT', period: 'Jun 2026 – Present', description: 'An immersive EdTech platform bringing together 3D learning spaces, virtual classrooms, interactive coding labs, assignment management, and collaborative study. Exploring AI-powered hand-gesture recognition, live webcam drawing, a virtual air keyboard, and intelligent learning analytics.', tags: ['React', 'Three.js', 'WebGL', 'Node.js', 'JavaScript', 'Python', 'OpenCV'], filters: ['Web & UI', 'Backend', 'AI & Vision'], status: 'Active Development', github: 'https://github.com/Sanjanabanjare/eduverse-3d', featured: true, architecture: ['React interface', 'Three.js / WebGL', 'Node.js services', 'Python / OpenCV exploration'], live: null, image: null },
  { id: '02', title: 'GymPro — Fitness Center Management System', badge: 'FULL-STACK PLATFORM', period: 'July 2026', description: 'Developed a full-stack fitness management platform to streamline gym operations and member management. Built interactive dashboards and backend services with database integration, API functionality, and authentication to support efficient data management.', tags: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT'], filters: ['Web & UI', 'Backend'], status: 'Completed', github: 'https://github.com/Sanjanabanjare/gympro', featured: false, architecture: ['React / Vite dashboard', 'Express.js REST API', 'JWT authentication', 'MongoDB data layer'], live: null, image: null },
  { id: '03', title: 'Real-Time Process Monitoring Dashboard', badge: 'SYSTEMS & OS ENGINEERING', period: '2025 – 2026', description: 'Developed a Real-Time Process Monitoring Dashboard using C++ and Operating System concepts to monitor active processes, CPU utilization, memory consumption, and system performance metrics. Implemented process tracking, resource monitoring, and real-time data display.', tags: ['C++', 'Operating Systems', 'System Programming', 'Monitoring', 'Performance Analytics'], filters: ['Systems'], status: 'Completed', github: 'https://github.com/Sanjanabanjare/Real-Time-Process-Monitoring-Dashboard', featured: false, architecture: ['Operating system process data', 'C++ monitoring logic', 'Resource metrics', 'Dashboard display'], live: null, image: null },
];

const projectFilters = ['All work', 'Web & UI', 'Backend', 'AI & Vision', 'Systems'];

function Architecture({ items }) {
  return <div className="architecture-flow" aria-label="High-level architecture diagram">{items.map((item, index) => <span key={item}>{item}{index < items.length - 1 && <i aria-hidden="true">→</i>}</span>)}</div>;
}

export default function ProjectsSection() {
  const [expanded, setExpanded] = useState('01');
  const [activeFilter, setActiveFilter] = useState('All work');
  const visibleProjects = activeFilter === 'All work'
    ? projects
    : projects.filter((project) => project.filters.includes(activeFilter));
  return <section className="portfolio-section projects-section" id="projects">
    <div className="section-container">
      <div className="section-header"><p className="section-kicker">03 / SELECTED WORK</p><h2 className="section-title">Featured <span>Projects.</span></h2><p className="section-subtitle">Project notes, technology choices, and source repositories. Live demos and product screenshots will appear here when published.</p></div>
      <div className="project-explorer" aria-label="Explore projects by focus area">
        <div className="project-explorer-copy"><span className="project-explorer-mark" aria-hidden="true">✳</span><span><strong>Find your angle</strong><small>Filter projects by the kind of work you’re hiring for.</small></span></div>
        <div className="project-filter-list" role="group" aria-label="Filter projects by focus area">
          {projectFilters.map((filter) => <button key={filter} type="button" className={`project-filter-chip ${activeFilter === filter ? 'is-active' : ''}`} aria-pressed={activeFilter === filter} onClick={() => { setActiveFilter(filter); setExpanded(''); }}>{filter}<span>{filter === 'All work' ? projects.length : projects.filter((project) => project.filters.includes(filter)).length}</span></button>)}
        </div>
      </div>
      <p className="project-filter-count" aria-live="polite">Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}{activeFilter !== 'All work' ? ` in ${activeFilter}` : ''}</p>
      <div className="projects-grid">{visibleProjects.map(proj => <article key={proj.id} id={`project-${proj.id}`} className={`project-card interactive ${proj.featured ? 'featured-card' : ''}`}>
        <div className="project-card-top"><div className="card-top-left"><span className="project-index">{proj.id}</span><span className="project-badge">{proj.badge}</span></div><span className="project-period">{proj.period}</span></div>
        <div className="project-card-body"><h3 className="project-title">{proj.title}</h3><p className="project-description">{proj.description}</p></div>
        <div className="project-tags-wrap">{proj.tags.map(tag => <span key={tag} className="project-tag">{tag}</span>)}</div>
        <div className="project-links-row"><a href={proj.github} target="_blank" rel="noopener noreferrer" className="project-github-btn interactive">View GitHub repository ↗</a><button className="case-study-toggle" type="button" aria-expanded={expanded === proj.id} aria-controls={`case-study-${proj.id}`} onClick={() => setExpanded(expanded === proj.id ? '' : proj.id)}>{expanded === proj.id ? 'Hide case study' : 'Explore case study'} <span aria-hidden="true">{expanded === proj.id ? '−' : '+'}</span></button></div>
        {expanded === proj.id && <div className="case-study-details" id={`case-study-${proj.id}`}><div><span className="feature-tag">PROJECT STATUS</span><p>{proj.status}</p></div><div><span className="feature-tag">HIGH-LEVEL ARCHITECTURE</span><Architecture items={proj.architecture} /></div><div className="case-study-links">{proj.live ? <a href={proj.live} target="_blank" rel="noopener noreferrer">Live demo ↗</a> : <span className="case-study-unavailable">Live demo not published</span>}{proj.image ? <img src={proj.image} alt={`${proj.title} project screenshot`} loading="lazy" /> : <span className="case-study-unavailable">Project screenshot not available yet</span>}<a href={proj.github} target="_blank" rel="noopener noreferrer">Source code ↗</a></div></div>}
      </article>)}</div>
      <GitHubActivity />
    </div>
  </section>;
}
