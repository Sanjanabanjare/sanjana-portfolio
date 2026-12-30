import { useState } from 'react';

const projects = [
  { id: '01', title: 'EduVerse 3D – Immersive Virtual Learning Platform', badge: 'FEATURED · COMPLETED PROJECT', period: 'June – November 2026', description: 'An immersive EdTech platform bringing together 3D learning spaces, virtual classrooms, interactive coding labs, assignment management, and collaborative study. Exploring AI-powered hand-gesture recognition, live webcam drawing, a virtual air keyboard, and intelligent learning analytics.', tags: ['React', 'Three.js', 'WebGL', 'Node.js', 'JavaScript', 'Python', 'OpenCV'], filters: ['Web & UI', 'Backend', 'AI & Vision'], status: 'Completed', github: 'https://github.com/Sanjanabanjare/eduverse-3d', featured: true, architecture: ['React interface', 'Three.js / WebGL', 'Node.js services', 'Python / OpenCV exploration'], live: null, image: null },
  { id: '02', title: 'GymPro — Fitness Center Management System', badge: 'FULL-STACK PLATFORM', period: 'July 2026', description: 'Developed a full-stack fitness management platform to streamline gym operations and member management. Built interactive dashboards and backend services with database integration, API functionality, and authentication to support efficient data management.', tags: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT'], filters: ['Web & UI', 'Backend'], status: 'Completed', github: 'https://github.com/Sanjanabanjare/gympro', featured: false, architecture: ['React / Vite dashboard', 'Express.js REST API', 'JWT authentication', 'MongoDB data layer'], live: null, image: null },
  { id: '03', title: 'Real-Time Process Monitoring Dashboard', badge: 'SYSTEMS & OS ENGINEERING', period: 'December 2025', description: 'Developed a Real-Time Process Monitoring Dashboard using C++ and Operating System concepts to monitor active processes, CPU utilization, memory consumption, and system performance metrics. Implemented process tracking, resource monitoring, and real-time data display.', tags: ['C++', 'Operating Systems', 'System Programming', 'Monitoring', 'Performance Analytics'], filters: ['Systems'], status: 'Completed', github: 'https://github.com/Sanjanabanjare/Real-Time-Process-Monitoring-Dashboard', featured: false, architecture: ['Operating system process data', 'C++ monitoring logic', 'Resource metrics', 'Dashboard display'], live: null, image: null },
  { id: '04', title: 'HORLOGE — 3D Luxury Watch E-Commerce', badge: 'IMMERSIVE E-COMMERCE', period: 'October – December 2026', description: 'Designed and developed a responsive luxury watch storefront that showcases watch design and craftsmanship through immersive 3D visuals. The platform brings together product discovery, customer accounts, inventory, and order management in a streamlined shopping experience.', tags: ['React', 'Three.js', 'JavaScript', 'WebGL', 'HTML', 'CSS', 'UI/UX Design'], filters: ['Web & UI', 'Immersive 3D'], status: 'Developed', github: 'https://github.com/Sanjanabanjare/Harloge', featured: false, architecture: ['Responsive storefront', '3D watch presentation', 'Product and account features', 'Inventory and order management'], live: null, image: null },
];

const projectFilters = ['All work', 'Web & UI', 'Backend', 'AI & Vision', 'Systems', 'Immersive 3D'];

// Keep project IDs stable for existing links while showing the newest work first.
// Sort by the listed start date.
const projectStartDates = { '01': '2026-06-01', '02': '2026-07-01', '03': '2025-12-01', '04': '2026-10-01' };
const orderedProjects = [...projects].sort((a, b) => (projectStartDates[b.id] || '').localeCompare(projectStartDates[a.id] || ''));

const projectInsights = {
  '01': { focus: 'Immersive learning', approach: 'Combine interactive 3D classrooms with coding labs and collaborative learning.', explore: 'Gesture recognition and webcam drawing are areas of exploration.' },
  '02': { focus: 'Gym operations', approach: 'Connect member management dashboards to authenticated backend services.', explore: 'Database integration and APIs support the management workflows.' },
  '03': { focus: 'System visibility', approach: 'Present process, CPU and memory information in a live dashboard.', explore: 'C++ and operating system concepts drive the monitoring logic.' },
  '04': { focus: 'Luxury product discovery', approach: 'Present watch craftsmanship through interactive 3D storefront visuals.', explore: 'Account, inventory and order features support the shopping journey.' },
};

function ProjectInsight({ project }) {
  const insight = projectInsights[project.id];
  return <div className="project-insight">
    <div className="project-insight-heading"><span aria-hidden="true">✳</span><div><span className="feature-tag">DESIGN IN PRACTICE</span><h4>{insight.focus}</h4></div></div>
    <div className="project-insight-steps"><div><span>01 / Approach</span><p>{insight.approach}</p></div><div><span>02 / Implementation</span><p>{insight.explore}</p></div></div>
  </div>;
}

function Architecture({ items }) {
  return <div className="architecture-flow" aria-label="High-level architecture diagram">{items.map((item, index) => <span key={item}>{item}{index < items.length - 1 && <i aria-hidden="true">→</i>}</span>)}</div>;
}

function ProjectComparison() {
  const [open, setOpen] = useState(false);
  const [first, setFirst] = useState(orderedProjects[0].id);
  const [second, setSecond] = useState(orderedProjects[1].id);
  const selected = [first, second].map(id => projects.find(project => project.id === id));
  const shared = selected[0].tags.filter(tag => selected[1].tags.includes(tag));
  return <div className="project-comparison">
    <button type="button" className="comparison-toggle" aria-expanded={open} aria-controls="project-comparison-panel" onClick={() => setOpen(value => !value)}>
      <span><strong>Compare projects</strong><small>Explore two projects side by side</small></span><span aria-hidden="true">{open ? '−' : '+'}</span>
    </button>
    {open && <div id="project-comparison-panel" className="comparison-panel">
      <div className="comparison-columns">
        {selected.map((project, index) => <div className="comparison-column" key={index}>
          <label htmlFor={`compare-project-${index}`}>Project {index + 1}</label>
          <select id={`compare-project-${index}`} value={project.id} onChange={event => index === 0 ? setFirst(event.target.value) : setSecond(event.target.value)}>
            {orderedProjects.map(option => <option key={option.id} value={option.id} disabled={option.id === (index === 0 ? second : first)}>{option.title}</option>)}
          </select>
          <h3>{project.title}</h3>
          <p>{project.period} · {project.status}</p>
          <p>{projectInsights[project.id].focus}</p>
          <div className="comparison-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <a href={project.github}>View repository ↗</a>
        </div>)}
      </div>
      <p className="comparison-shared" aria-live="polite"><strong>Shared technologies</strong> {shared.length ? shared.join(' · ') : 'No shared technologies listed.'}</p>
    </div>}
  </div>;
}

export default function ProjectsSection() {
  const [expanded, setExpanded] = useState(orderedProjects[0].id);
  const [activeFilter, setActiveFilter] = useState('All work');
  const visibleProjects = activeFilter === 'All work'
    ? orderedProjects
    : orderedProjects.filter((project) => project.filters.includes(activeFilter));
  return <section className="portfolio-section projects-section" id="projects">
    <div className="section-container">
      <div className="section-header"><p className="section-kicker">03 / SELECTED WORK</p><h2 className="section-title">Featured <span>Projects.</span></h2><p className="section-subtitle">Project notes, technology choices, and source repositories.</p></div>
      <div className="project-explorer" aria-label="Explore projects by focus area">
        <div className="project-explorer-copy"><span className="project-explorer-mark" aria-hidden="true">✳</span><span><strong>Find your angle</strong><small>Filter projects by the kind of work you’re hiring for.</small></span></div>
        <div className="project-filter-list" role="group" aria-label="Filter projects by focus area">
          {projectFilters.map((filter) => <button key={filter} type="button" className={`project-filter-chip ${activeFilter === filter ? 'is-active' : ''}`} aria-pressed={activeFilter === filter} onClick={() => { setActiveFilter(filter); setExpanded(''); }}>{filter}<span>{filter === 'All work' ? projects.length : projects.filter((project) => project.filters.includes(filter)).length}</span></button>)}
        </div>
      </div>
      <ProjectComparison />
      <p className="project-filter-count" aria-live="polite">Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}{activeFilter !== 'All work' ? ` in ${activeFilter}` : ''}</p>
      <div className="projects-grid">{visibleProjects.map((proj, index) => <article key={proj.id} id={`project-${proj.id}`} className={`project-card interactive ${proj.featured ? 'featured-card' : ''}`}>
        <div className="project-card-top"><div className="card-top-left"><span className="project-index">{String(index + 1).padStart(2, '0')}</span><span className="project-badge">{proj.featured ? 'COMPLETED PROJECT' : proj.badge}</span></div><span className="project-period">{proj.period}</span></div>
        <div className="project-card-body">
          {proj.featured && <span className="project-featured-label"><span aria-hidden="true">✳</span> Featured project</span>}
          <h3 className="project-title">{proj.title}</h3>
          <p className="project-description">{proj.description}</p>
        </div>
        <div className="project-tags-wrap">{proj.tags.map(tag => <span key={tag} className="project-tag">{tag}</span>)}</div>
        <div className="project-links-row"><a href={proj.github} className="project-github-btn interactive">View GitHub repository ↗</a><button className="case-study-toggle" type="button" aria-expanded={expanded === proj.id} aria-controls={`case-study-${proj.id}`} onClick={() => setExpanded(expanded === proj.id ? '' : proj.id)}>{expanded === proj.id ? 'Hide case study' : 'Explore case study'} <span aria-hidden="true">{expanded === proj.id ? '−' : '+'}</span></button></div>
        {expanded === proj.id && <div className="case-study-details" id={`case-study-${proj.id}`}>
          <ProjectInsight project={proj} />
          <div><span className="feature-tag">PROJECT STATUS</span><p>{proj.status}</p></div>
          <div><span className="feature-tag">HIGH-LEVEL ARCHITECTURE</span><Architecture items={proj.architecture} /></div>
          <div className="case-study-links">
            {proj.live && <a href={proj.live} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
            {proj.image && <img src={proj.image} alt={`${proj.title} project screenshot`} loading="lazy" />}
            <a href={proj.github}>Source code ↗</a>
          </div>
        </div>}
      </article>)}</div>
    </div>
  </section>;
}
