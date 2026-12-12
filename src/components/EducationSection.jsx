import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function EducationSection() {
  const [selectedCertificateIndex, setSelectedCertificateIndex] = useState(null);
  const educationList = [
    {
      degree: 'Bachelor of Technology (B.Tech.)',
      major: 'Computer Science and Engineering',
      institution: 'Lovely Professional University (LPU), Punjab',
      period: 'August 2024 – Present',
      scoreLabel: 'CGPA',
      score: '7.3',
      highlight: 'Specializing in Full-Stack Web Development, Data Structures & Cloud Systems',
    },
    {
      degree: 'Higher Secondary Education (Class XII)',
      major: 'Science Stream (PCM)',
      institution: 'Ashoka Public School, Chhattisgarh',
      period: '2021 – 2023',
      scoreLabel: 'Percentage',
      score: '70%',
      highlight: 'Strong foundation in Mathematics, Physics, and Analytical Logic',
    },
    {
      degree: 'Secondary Education (Class X)',
      major: 'General Curriculum',
      institution: 'Happy Public School, Chhattisgarh',
      period: '2019 – 2021',
      scoreLabel: 'Percentage',
      score: '97%',
      highlight: 'Academic excellence and top-tier scholastic achievement',
    },
  ];

  const certifications = [
    {
      title: 'Database Management System',
      issuer: 'Infosys Springboard',
      date: 'August 2026',
      icon: '🗄️',
    },
    {
      title: 'Advanced Backend Development',
      issuer: 'Lovely Professional University',
      date: 'July 2026',
      icon: '⚡',
      image: '/certificates/advanced-backend.png',
      credential: 'Advanced Backend Development with Node.js, Express and MongoDB',
    },
    {
      title: 'Java Programming Language',
      issuer: 'Neo Browser',
      date: 'May 2026',
      icon: '☕',
      image: '/certificates/java-programming.png',
      credential: 'Programming in Java',
    },
    {
      title: 'C++ Programming',
      issuer: 'Infosys Springboard',
      date: 'August 2025',
      icon: '⚙️',
      image: '/certificates/cpp-infosys.png',
      credential: 'Programming Using C++',
    },
    {
      title: 'Computer Programming',
      issuer: 'Lovely Professional University · iamneo',
      date: 'January – May 2025',
      icon: '💻',
      image: '/certificates/computer-programming.png',
      credential: 'Computer Programming · 72-hour online course',
    },
    {
      title: 'Artificial Intelligence & Machine Learning',
      issuer: 'Skillera',
      date: 'March 2025',
      icon: '🤖',
      image: '/certificates/ai-ml-skillera.png',
      credential: 'Introduction to AI & ML · proctored examination',
    },
    {
      title: 'AWS & AI Skill Development Program',
      issuer: 'Cloud Computing and Artificial Intelligence',
      date: 'May 2025',
      icon: '☁️',
    },
  ];

  const viewableCertificates = certifications.filter((certificate) => certificate.image);
  const selectedCertificate = selectedCertificateIndex === null
    ? null
    : viewableCertificates[selectedCertificateIndex];

  useEffect(() => {
    if (selectedCertificateIndex === null) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function closeOnEscape(event) {
      if (event.key === 'Escape') setSelectedCertificateIndex(null);
      if (event.key === 'ArrowRight') {
        setSelectedCertificateIndex((index) => (index + 1) % viewableCertificates.length);
      }
      if (event.key === 'ArrowLeft') {
        setSelectedCertificateIndex((index) => (index - 1 + viewableCertificates.length) % viewableCertificates.length);
      }
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedCertificateIndex, viewableCertificates.length]);

  const experienceCertificates = [
    {
      title: 'Operations Internship Certificate',
      issuer: 'AppKit Studio Pvt. Ltd.',
      detail: 'Operations Intern · May 2026 – August 2026',
      url: 'https://drive.google.com/file/d/1iBOOMGSfdel8i6uBlCJjmxaZaIU4B7tR/view?usp=drive_link',
      icon: '↗',
    },
    {
      title: 'Backend Development Training Certificate',
      issuer: 'Backend Engineering Program',
      detail: 'Backend Development Trainee · March 2026 – July 2026',
      url: 'https://drive.google.com/file/d/1mcC6fGucaACJtPtxe8p9moqAfzXeEB4t/view?usp=drive_link',
      icon: '↗',
    },
  ];

  return (
    <section className="portfolio-section education-section" id="education">
      <div className="section-container">
        <div className="section-header">
          <p className="section-kicker">05 / ACADEMIC & CREDENTIALS</p>
          <h2 className="section-title">
            Education & <span>Certifications.</span>
          </h2>
          <p className="section-subtitle">
            Formal education in Computer Science and Engineering accompanied by
            industry-recognized certifications in software engineering.
          </p>
        </div>

        <div className="education-certs-layout">
          {/* Education Column */}
          <div className="education-column">
            <h3 className="sub-column-heading">
              <span className="col-icon">🎓</span> Academic Background
            </h3>

            <div className="edu-cards-stack">
              {educationList.map((edu, idx) => (
                <div key={idx} className="edu-card interactive">
                  <div className="edu-card-top">
                    <div>
                      <h4 className="edu-degree">{edu.degree}</h4>
                      <p className="edu-major">{edu.major}</p>
                      <p className="edu-institution">{edu.institution}</p>
                    </div>
                    <div className="edu-score-pill">
                      <span className="score-label">{edu.scoreLabel}</span>
                      <span className="score-val">{edu.score}</span>
                    </div>
                  </div>

                  <p className="edu-highlight">{edu.highlight}</p>
                  <span className="edu-period">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="certifications-column">
            <h3 className="sub-column-heading">
              <span className="col-icon">📜</span> Professional Certifications
            </h3>

            <div className="certs-grid">
              {certifications.map((cert, idx) => (
                <article key={idx} className={`cert-card${cert.image ? ' has-certificate' : ''}`}>
                  <span className="cert-icon">{cert.icon}</span>
                  <div className="cert-info">
                    <h4 className="cert-title">{cert.title}</h4>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <span className="cert-date">{cert.date}</span>
                    {cert.image && (
                      <button
                        type="button"
                        className="view-certificate-button"
                        onClick={() => setSelectedCertificateIndex(viewableCertificates.findIndex((item) => item.title === cert.title))}
                        aria-label={`View ${cert.title} certificate`}
                      >
                        View certificate <span aria-hidden="true">↗</span>
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="experience-certificates">
              <h4>Internship & training certificates</h4>
              <div className="experience-certificates-grid">
                {experienceCertificates.map((certificate) => (
                  <a key={certificate.title} className="experience-certificate-card" href={certificate.url} target="_blank" rel="noreferrer" aria-label={`Open ${certificate.title} in a new tab`}>
                    <span className="experience-certificate-icon" aria-hidden="true">{certificate.icon}</span>
                    <span className="experience-certificate-copy">
                      <strong>{certificate.title}</strong>
                      <small>{certificate.issuer}</small>
                      <small>{certificate.detail}</small>
                    </span>
                    <span className="experience-certificate-open">Open certificate ↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {selectedCertificate && createPortal(
        <div className="certificate-viewer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedCertificateIndex(null); }}>
          <section className="certificate-viewer" role="dialog" aria-modal="true" aria-labelledby="certificate-viewer-title">
            <div className="certificate-viewer-header">
              <div>
                <p className="certificate-viewer-kicker">CREDENTIAL · {selectedCertificate.date}</p>
                <h3 id="certificate-viewer-title" aria-live="polite">{selectedCertificate.title}</h3>
                <p>{selectedCertificate.issuer} · {selectedCertificate.credential}</p>
              </div>
              <button type="button" className="certificate-viewer-close" onClick={() => setSelectedCertificateIndex(null)} aria-label="Close certificate viewer">×</button>
            </div>
            <div className="certificate-viewer-image-wrap">
              <img key={selectedCertificate.image} src={selectedCertificate.image} alt={`${selectedCertificate.title} certificate awarded to Sanjana Banjare`} />
            </div>
            <div className="certificate-viewer-footer">
              <span>Verified credential preview</span>
              <div className="certificate-viewer-navigation" role="group" aria-label="Browse certificates">
                <button type="button" onClick={() => setSelectedCertificateIndex((index) => (index - 1 + viewableCertificates.length) % viewableCertificates.length)} aria-label="Previous certificate (left arrow)">←</button>
                <span>{String(selectedCertificateIndex + 1).padStart(2, '0')} / {String(viewableCertificates.length).padStart(2, '0')}</span>
                <button type="button" onClick={() => setSelectedCertificateIndex((index) => (index + 1) % viewableCertificates.length)} aria-label="Next certificate (right arrow)">→</button>
              </div>
              <a href={selectedCertificate.image} download aria-label={`Download ${selectedCertificate.title} certificate image`}>Download image ↗</a>
            </div>
          </section>
        </div>,
        document.body
      )}
    </section>
  );
}
