import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhyHireMe from './components/WhyHireMe';
import RecruiterMode from './components/RecruiterMode';
import CommandPalette from './components/CommandPalette';
import CustomCursor from './components/CustomCursor';
import './App.css';

function App() {
  const [characterState, setCharacterState] = useState({
    isEyeContact: true,
    frame: 'center',
    angleDeg: 0,
  });

  const [activeSection, setActiveSection] = useState('home');
  const [portraitMotionEnabled, setPortraitMotionEnabled] = useState(true);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active = null;
    let frame = 0;
    let point = null;
    const reset = () => {
      if (active) {
        active.style.removeProperty('--tilt-x');
        active.style.removeProperty('--tilt-y');
        active.classList.remove('pointer-tilt');
        active = null;
      }
    };
    const render = () => {
      frame = 0;
      if (!point || !finePointer.matches || reducedMotion.matches) { reset(); return; }
      const card = point.target.closest?.('.why-hire-card, .project-card, .skill-category-card');
      if (card !== active) reset();
      if (!card) return;
      active = card;
      const bounds = card.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (point.x - bounds.left) / bounds.width * 2 - 1));
      const y = Math.max(-1, Math.min(1, (point.y - bounds.top) / bounds.height * 2 - 1));
      card.classList.add('pointer-tilt');
      card.style.setProperty('--tilt-x', `${-y * 2}deg`);
      card.style.setProperty('--tilt-y', `${x * 2.5}deg`);
    };
    const move = event => {
      if (event.pointerType !== 'mouse') return;
      point = { x: event.clientX, y: event.clientY, target: event.target };
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    const stop = () => { point = null; reset(); };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', stop, { passive: true });
    document.addEventListener('mouseleave', stop);
    reducedMotion.addEventListener('change', stop);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', stop);
      document.removeEventListener('mouseleave', stop);
      reducedMotion.removeEventListener('change', stop);
      window.cancelAnimationFrame(frame);
      reset();
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const progress = document.querySelector('.reading-progress');
    const sections = Array.from(document.querySelectorAll('.portfolio-section'));
    const cards = Array.from(document.querySelectorAll(
      '.why-hire-card, .project-card, .timeline-item, .skill-category-card, .edu-card, .cert-card'
    ));
    let frame = 0;
    let observer;
    const updateProgress = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
      progress?.style.setProperty('--reading-progress', String(ratio));
      if (!reducedMotion.matches) {
        const viewport = window.innerHeight;
        sections.forEach(section => {
          const bounds = section.getBoundingClientRect();
          if (bounds.bottom < 0 || bounds.top > viewport) return;
          const travel = Math.max(0, Math.min(1, (viewport - bounds.top) / (viewport + bounds.height)));
          section.style.setProperty('--section-travel', String(travel));
        });
      }
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };
    const configureReveals = () => {
      observer?.disconnect();
      cards.forEach(card => card.classList.remove('scroll-arrived'));
      sections.forEach(section => section.style.removeProperty('--section-travel'));
      if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-arrived');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      cards.forEach(card => observer.observe(card));
    };
    configureReveals();
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    reducedMotion.addEventListener('change', configureReveals);
    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      reducedMotion.removeEventListener('change', configureReveals);
      cards.forEach(card => card.classList.remove('scroll-arrived'));
      sections.forEach(section => section.style.removeProperty('--section-travel'));
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('.portfolio-section');
    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('section-motion-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '-12% 0px -12% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('section-motion-ready');
    };
  }, []);

  // Track active section for navbar highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];
      const scrollPos = window.scrollY + 250;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="portfolio-app">
      <div className="reading-progress" aria-hidden="true" />
      {/* Custom Magnetic Cursor */}
      <CustomCursor isEyeContact={characterState.isEyeContact} />

      {/* Centered Floating Frosted-Glass Navigation */}
      <Navbar
        activeSection={activeSection}
        portraitMotionEnabled={portraitMotionEnabled}
        onPortraitMotionToggle={() => setPortraitMotionEnabled((enabled) => !enabled)}
      />
      <RecruiterMode />
      <CommandPalette />

      {/* Award-Winning Luxury Hero Section with 360° Zero-Lag Cursor Tracking */}
      <Hero onStateUpdate={setCharacterState} motionEnabled={portraitMotionEnabled} />

      <AboutSection />
      <WhyHireMe />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}

export default App;
