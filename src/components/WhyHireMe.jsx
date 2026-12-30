const strengths = [
  { number: '01', title: 'Backend Engineering', copy: <>I design secure and maintainable backend systems using <strong>Node.js, Express.js, REST APIs, MongoDB, and MySQL</strong>, with careful attention to authentication, data modelling, integrations, and application performance.</> },
  { number: '02', title: 'End-to-End Product Development', copy: <>From responsive <strong>React.js interfaces</strong> to backend logic and database workflows, I build complete applications where every layer works together — not just attractive screens, but products users can actually use.</> },
  { number: '03', title: 'Applied Innovation', copy: <>Through projects such as <strong>EduVerse and HORLOGE</strong>, I have explored immersive 3D interfaces and modern interaction patterns to create more engaging experiences for education and commerce.</> },
  { number: '04', title: 'Ownership & Collaborative Execution', copy: <>My operations internship and project experience have strengthened my communication, coordination, and follow-through. I understand requirements quickly, collaborate effectively, and take responsibility for delivering complete, polished results.</> },
];

export default function WhyHireMe() {
  return <section className="portfolio-section why-hire-section" id="why-hire">
    <div className="section-container">
      <div className="section-header">
        <p className="section-kicker">ENGINEERING STRENGTHS</p>
        <h2 className="section-title">Why Work <span>With Me</span></h2>
        <p className="why-hire-statement"><strong>I think beyond the code — analyzing challenges, understanding systems, and transforming complex ideas into intelligent digital solutions.</strong></p>
        <p className="section-subtitle">I approach software development with an analytical mindset — understanding problems, evaluating possibilities, and engineering solutions that balance functionality, performance, and user experience. Across <strong>8+ projects</strong>, I have explored different technologies and development approaches, turning concepts into practical applications while continuously refining my technical skills and problem-solving abilities.</p>
      </div>
      <div className="why-hire-grid">{strengths.map(item => <article className="why-hire-card interactive" key={item.number}>
        <span className="why-hire-number">{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p>
      </article>)}</div>
      <div className="why-hire-cta">
        <p><strong>Looking for a developer who can understand the problem, build the complete solution, and deliver with ownership?</strong> Let’s build something valuable together.</p>
        <a href="#contact">Let’s connect ↗</a>
      </div>
    </div>
  </section>;
}
