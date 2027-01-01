const steps = [
  {
    step: '01',
    title: 'Discovery & Audit',
    description: 'We review your use case, data sources, compliance needs, and the systems the AI has to work with.',
  },
  {
    step: '02',
    title: 'Architecture & Design',
    description: 'We design the models, retrieval and agent workflows, access controls, and evaluation plan around your organisation.',
  },
  {
    step: '03',
    title: 'Integration & Testing',
    description: 'We integrate with your systems, test accuracy and load on realistic data, and train your team.',
  },
  {
    step: '04',
    title: 'Live Launch & Operations',
    description: 'We deploy to production with continuous monitoring, fallback handling, and automated backups.',
  },
]

export default function ProcessSection() {
  return (
    <section id="process" className="section section-alt">
      <div style={{ marginBottom: '48px' }}>
        <div className="section-label">Our Process</div>
        <h2 className="section-title">How we partner with your team</h2>
        <p className="section-description">
          A structured, transparent engagement model designed to move from initial assessment to live production seamlessly.
        </p>
      </div>

      <div className="process-grid">
        {steps.map((item, i) => (
          <div key={i} className="process-card">
            <div className="process-number">{item.step}</div>
            <h3 className="process-title">{item.title}</h3>
            <p className="process-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
