const strengths = [
  { number: '01', title: 'Backend-minded problem solving', copy: 'I connect application behavior to APIs, data models, and the systems behind the interface.' },
  { number: '02', title: 'Full-stack perspective', copy: 'I work across React interfaces and Node.js services, keeping the user journey and implementation in view.' },
  { number: '03', title: 'Curious by design', copy: 'Projects like EduVerse let me explore emerging interaction patterns while continuing to learn through building.' },
  { number: '04', title: 'Reliable collaboration', copy: 'My operations and freelance work strengthened communication, coordination, and thoughtful execution.' },
];

export default function WhyHireMe() {
  return <section className="portfolio-section why-hire-section" id="why-hire">
    <div className="section-container">
      <div className="section-header">
        <p className="section-kicker">A QUICK INTRODUCTION</p>
        <h2 className="section-title">Why work <span>with me.</span></h2>
        <p className="section-subtitle">A practical engineering mindset, a broad technical foundation, and care for the people using what I build.</p>
      </div>
      <div className="why-hire-grid">{strengths.map(item => <article className="why-hire-card interactive" key={item.number}>
        <span className="why-hire-number">{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p>
      </article>)}</div>
    </div>
  </section>;
}
