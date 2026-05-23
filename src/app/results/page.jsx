'use client'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const waitData = [
  { agents: 1, peak: 42, offpeak: 18 },
  { agents: 2, peak: 24, offpeak: 9 },
  { agents: 3, peak: 12, offpeak: 4 },
  { agents: 4, peak: 6, offpeak: 2 },
  { agents: 5, peak: 3, offpeak: 1 },
]

const queueData = [
  { time: '8AM', queue: 2, served: 5 },
  { time: '9AM', queue: 5, served: 8 },
  { time: '10AM', queue: 12, served: 10 },
  { time: '11AM', queue: 18, served: 12 },
  { time: '12PM', queue: 14, served: 14 },
  { time: '1PM', queue: 8, served: 16 },
  { time: '2PM', queue: 5, served: 15 },
  { time: '3PM', queue: 9, served: 13 },
  { time: '4PM', queue: 15, served: 11 },
  { time: '5PM', queue: 20, served: 10 },
  { time: '6PM', queue: 10, served: 12 },
]

const tooltipStyle = {
  background: '#1a2235',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 8,
  color: '#f1f5f9',
  fontSize: 13,
}

const findings = [
  { icon: '🏆', title: 'Optimal Agent Count', desc: 'Deploying 3–4 agents during peak hours reduces average wait time below 10 seconds — the threshold for acceptable customer experience.', color: '#00d4aa' },
  { icon: '📈', title: 'Peak Hour Impact', desc: 'Queue length spikes between 10AM–12PM and 4PM–6PM. Proactive staffing during these windows prevents backlog buildup.', color: '#3b82f6' },
  { icon: '⚖️', title: 'Traffic Intensity (ρ)', desc: 'When arrival rate exceeds service capacity (ρ ≥ 1), queues grow indefinitely. Maintaining ρ < 0.8 ensures system stability.', color: '#f59e0b' },
  { icon: '💡', title: 'FIFO Validation', desc: 'The FIFO discipline proved fair and efficient under moderate loads; priority routing would further reduce wait times for high-value customers.', color: '#a78bfa' },
]

export default function ResultsPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 100 }}>

        <section style={{ padding: '60px 2rem 40px', maxWidth: 900, margin: '0 auto' }}>
          <p className="section-label" style={{ marginBottom: 16 }}>Results & Analysis</p>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: 20, letterSpacing: '-0.02em' }}>
            Simulation <span className="gradient-text">Findings</span>
          </h1>
          <p style={{ fontSize: 16, color: 'var(--c-muted)', maxWidth: 600, lineHeight: 1.8 }}>
            Key performance metrics across different scenarios reveal clear patterns for optimizing call center operations.
          </p>
        </section>

        <section style={{ padding: '20px 2rem 80px', maxWidth: 1100, margin: '0 auto' }}>

          {/* Chart 1: Agents vs Wait Time */}
          <div className="card" style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Average Wait Time vs. Number of Agents</h3>
            <p style={{ fontSize: 13, color: 'var(--c-muted)', marginBottom: 24 }}>Peak vs. off-peak comparison — increasing agents significantly reduces wait time during peak hours.</p>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={waitData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="agents" stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} label={{ value: 'Agents', position: 'insideBottom', offset: -2, fill: '#94a3b8', fontSize: 12 }} />
                <YAxis stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} label={{ value: 'Avg Wait (s)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 13, color: '#94a3b8' }} />
                <Line type="monotone" dataKey="peak" name="Peak Hours" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 5, fill: '#ef4444' }} />
                <Line type="monotone" dataKey="offpeak" name="Off-Peak" stroke="#00d4aa" strokeWidth={2.5} dot={{ r: 5, fill: '#00d4aa' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Chart 2: Queue over day */}
          <div className="card" style={{ marginBottom: 40 }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Queue Length & Calls Served Throughout the Day</h3>
            <p style={{ fontSize: 13, color: 'var(--c-muted)', marginBottom: 24 }}>Morning and late-afternoon peaks are clearly visible — ideal times for maximum agent deployment.</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={queueData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <YAxis stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 13, color: '#94a3b8' }} />
                <Bar dataKey="queue" name="Queue Length" fill="#ef444460" stroke="#ef4444" strokeWidth={1} radius={[4,4,0,0]} />
                <Bar dataKey="served" name="Calls Served" fill="#00d4aa60" stroke="#00d4aa" strokeWidth={1} radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Key Findings */}
          <p className="section-label" style={{ marginBottom: 20 }}>Key Findings</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 40 }}>
            {findings.map((f, i) => (
              <div key={i} style={{
                background: 'var(--c-surface)', border: `1px solid ${f.color}25`,
                borderRadius: 14, padding: '1.25rem',
              }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{f.icon}</div>
                <h4 style={{ fontWeight: 600, fontSize: 15, color: f.color, marginBottom: 8 }}>{f.title}</h4>
                <p style={{ fontSize: 13, color: 'var(--c-muted)', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Recommendations */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(0,212,170,0.08) 0%, rgba(59,130,246,0.08) 100%)',
            border: '1px solid rgba(0,212,170,0.2)', borderRadius: 16, padding: '2rem',
          }}>
            <p className="section-label" style={{ marginBottom: 14 }}>Recommendations</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                'Deploy a minimum of 3 agents during non-peak hours and 5+ during identified peak windows.',
                'Monitor traffic intensity (ρ) in real time; trigger alerts when ρ approaches 0.85.',
                'Implement scheduling shifts aligned with the 10AM–12PM and 4PM–6PM peak windows.',
                'Explore priority routing for high-value or long-waiting customers in future model iterations.',
                'Re-run simulation quarterly with updated real-world data to keep the model calibrated.',
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, fontSize: 14, color: 'var(--c-text)' }}>
                  <span style={{ color: 'var(--c-accent)', fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                  {r}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
