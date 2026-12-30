import { useMemo, useState } from 'react';

const nodes = [
  { name: 'React', group: 'Frontend', projects: [{ name: 'EduVerse 3D', id: '01' }, { name: 'GymPro', id: '02' }, { name: 'HORLOGE', id: '04' }] },
  { name: 'Three.js', group: 'Immersive UI', projects: [{ name: 'EduVerse 3D', id: '01' }, { name: 'HORLOGE', id: '04' }] },
  { name: 'WebGL', group: 'Immersive UI', projects: [{ name: 'EduVerse 3D', id: '01' }, { name: 'HORLOGE', id: '04' }] },
  { name: 'Node.js', group: 'Backend', projects: [{ name: 'EduVerse 3D', id: '01' }, { name: 'GymPro', id: '02' }] },
  { name: 'Express.js', group: 'Backend', projects: [{ name: 'GymPro', id: '02' }] },
  { name: 'MongoDB', group: 'Data', projects: [{ name: 'GymPro', id: '02' }] },
  { name: 'Python', group: 'Languages', projects: [{ name: 'EduVerse 3D', id: '01' }] },
  { name: 'OpenCV', group: 'Computer vision', projects: [{ name: 'EduVerse 3D', id: '01' }] },
  { name: 'C++', group: 'Systems', projects: [{ name: 'Real-Time Process Monitoring Dashboard', id: '03' }] },
  { name: 'REST APIs', group: 'Backend', projects: [{ name: 'EduVerse 3D', id: '01' }, { name: 'GymPro', id: '02' }] },
];

export default function TechUniverse() {
  const [selected, setSelected] = useState('React');
  const active = useMemo(() => nodes.find(node => node.name === selected) || nodes[0], [selected]);
  return <div className="tech-universe" aria-label="Interactive technology and project connections">
    <div className="tech-universe-orbit" aria-label="Choose a technology">
      {nodes.map((node, index) => <button key={node.name} type="button" className={`tech-node tech-node-${index % 5} ${selected === node.name ? 'is-selected' : ''}`} aria-pressed={selected === node.name} onClick={() => setSelected(node.name)}>{node.name}</button>)}
      <span className="tech-orbit-core" aria-hidden="true">SB<span>.</span></span>
    </div>
    <div className="tech-connection-panel" aria-live="polite">
      <span className="feature-tag">{active.group}</span><h3>{active.name}</h3>
      <p>Connected work</p><div className="tech-project-links">{active.projects.map(project => <a key={project.id} href={`#project-${project.id}`}>{project.name}<span aria-hidden="true">↗</span></a>)}</div>
    </div>
  </div>;
}
