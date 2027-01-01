const stats = [
  { value: '6+', label: 'AI Core Capabilities' },
  { value: '99.9%', label: 'System Uptime Target' },
  { value: '100%', label: 'Private & Secure Data' },
  { value: '24/7', label: 'Proactive Telemetry' },
]

export default function StatsSection() {
  return (
    <section className="stats-section">
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-item">
            <div className="stat-number">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
