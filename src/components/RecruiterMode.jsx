import { useState } from 'react';

const links = [
  { label: 'Resume', href: '/Sanjana-Banjare-Resume.pdf', download: true },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function RecruiterMode() {
  const [open, setOpen] = useState(false);
  return <div className="recruiter-mode">
    <button className="recruiter-trigger interactive" type="button" aria-expanded={open} aria-controls="recruiter-panel" onClick={() => setOpen(value => !value)}>
      <span className="recruiter-trigger-icon" aria-hidden="true">✳</span><span className="recruiter-label">Recruiter mode</span>
    </button>
    {open && <nav className="recruiter-panel" id="recruiter-panel" aria-label="Recruiter quick links">
      <p>Quick access</p>{links.map(link => <a key={link.label} href={link.href} {...(link.download ? { download: 'Sanjana-Banjare-Resume.pdf' } : {})} onClick={() => setOpen(false)}>{link.label}<span aria-hidden="true">↗</span></a>)}
    </nav>}
  </div>;
}
