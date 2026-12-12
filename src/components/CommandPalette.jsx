import { useEffect, useMemo, useRef, useState } from 'react';

const commands = [
  { label: 'Home', detail: 'Return to the portfolio intro', href: '#home', group: 'Navigate' },
  { label: 'About myself', detail: 'Read my background and approach', href: '#about', group: 'Navigate' },
  { label: 'Why work with me', detail: 'Explore my engineering strengths', href: '#why-hire', group: 'Navigate' },
  { label: 'Experience', detail: 'View internships and professional work', href: '#experience', group: 'Navigate' },
  { label: 'Projects', detail: 'Open project case studies and repositories', href: '#projects', group: 'Navigate' },
  { label: 'Skills', detail: 'Explore technologies and connected projects', href: '#skills', group: 'Navigate' },
  { label: 'Education', detail: 'View education and certifications', href: '#education', group: 'Navigate' },
  { label: 'Contact', detail: 'Jump to contact details and message form', href: '#contact', group: 'Navigate' },
  { label: 'Download resume', detail: 'Save a PDF copy of my resume', href: '/Sanjana-Banjare-Resume.pdf', group: 'Recruiter', download: true },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const filteredCommands = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return commands;
    return commands.filter((command) => `${command.label} ${command.detail} ${command.group}`.toLowerCase().includes(normalizedQuery));
  }, [query]);
  const closePalette = () => {
    setOpen(false);
    setQuery('');
  };

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      } else if (event.key === 'Escape') {
        closePalette();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="command-palette-trigger interactive"
        aria-label="Open quick navigation"
        onClick={() => setOpen(true)}
      >
        <span aria-hidden="true">⌕</span>
        <span>Quick jump</span>
        <kbd>⌘ K</kbd>
      </button>
      {open && (
        <div className="command-palette-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closePalette();
        }}>
          <section className="command-palette" role="dialog" aria-modal="true" aria-labelledby="command-palette-title">
            <h2 id="command-palette-title" className="sr-only">Quick navigation</h2>
            <div className="command-palette-search">
              <span aria-hidden="true">⌕</span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Where would you like to go?"
                aria-label="Search portfolio sections and actions"
              />
              <kbd>ESC</kbd>
            </div>
            <div className="command-palette-results" role="list" aria-label="Quick actions">
              {filteredCommands.map((command) => (
                <a
                  key={command.label}
                  role="listitem"
                  className="command-palette-item"
                  href={command.href}
                  {...(command.download ? { download: 'Sanjana-Banjare-Resume.pdf' } : {})}
                  onClick={closePalette}
                >
                  <span className="command-palette-item-icon" aria-hidden="true">↗</span>
                  <span className="command-palette-item-copy">
                    <strong>{command.label}</strong>
                    <small>{command.detail}</small>
                  </span>
                  <span className="command-palette-group">{command.group}</span>
                </a>
              ))}
              {filteredCommands.length === 0 && <p className="command-palette-empty">No matching sections. Try “projects” or “resume”.</p>}
            </div>
            <footer className="command-palette-footer"><span>Navigate your portfolio</span><span><kbd>↵</kbd> Open destination</span></footer>
          </section>
        </div>
      )}
    </>
  );
}
