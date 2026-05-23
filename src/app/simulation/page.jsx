'use client'
import { useState, useEffect, useRef } from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

function useSimulation(agents, arrivalRate, serviceRate, running) {
  const [metrics, setMetrics] = useState({ avgWait: 0, queueLen: 0, utilization: 0, served: 0, time: 0 })
  const stateRef = useRef({ queue: [], agentsBusy: 0, totalWait: 0, served: 0, time: 0, sumQL: 0, ticks: 0, sumBusy: 0 })
  const timerRef = useRef(null)

  useEffect(() => {
    if (!running) { clearInterval(timerRef.current); return }
    timerRef.current = setInterval(() => {
      const s = stateRef.current
      s.time += 1
      s.ticks += 1

      // Arrivals (Poisson-ish)
      const arrivals = Math.random() < arrivalRate / 60 ? 1 : 0
      for (let i = 0; i < arrivals; i++) s.queue.push(s.time)

      // Service completions
      if (s.agentsBusy > 0) {
        const freed = Math.random() < (serviceRate / 60) * s.agentsBusy ? 1 : 0
        s.agentsBusy = Math.max(0, s.agentsBusy - freed)
      }

      // Assign waiting customers to free agents
      while (s.queue.length > 0 && s.agentsBusy < agents) {
        const arrival = s.queue.shift()
        s.totalWait += s.time - arrival
        s.served += 1
        s.agentsBusy += 1
      }

      s.sumQL += s.queue.length
      s.sumBusy += s.agentsBusy

      setMetrics({
        avgWait: s.served > 0 ? +(s.totalWait / s.served).toFixed(1) : 0,
        queueLen: s.queue.length,
        utilization: agents > 0 ? +((s.sumBusy / s.ticks / agents) * 100).toFixed(1) : 0,
        served: s.served,
        time: s.time,
      })
    }, 200)
    return () => clearInterval(timerRef.current)
  }, [running, agents, arrivalRate, serviceRate])

  const reset = () => {
    stateRef.current = { queue: [], agentsBusy: 0, totalWait: 0, served: 0, time: 0, sumQL: 0, ticks: 0, sumBusy: 0 }
    setMetrics({ avgWait: 0, queueLen: 0, utilization: 0, served: 0, time: 0 })
  }

  return { metrics, reset }
}

export default function SimulationPage() {
  const [agents, setAgents] = useState(3)
  const [arrivalRate, setArrivalRate] = useState(4)
  const [serviceRate, setServiceRate] = useState(5)
  const [running, setRunning] = useState(false)
  const { metrics, reset } = useSimulation(agents, arrivalRate, serviceRate, running)

  const handleReset = () => { setRunning(false); reset() }

  const utilColor = metrics.utilization > 85 ? '#ef4444' : metrics.utilization > 60 ? '#f59e0b' : '#00d4aa'

  const metricCards = [
    { label: 'Avg Wait Time', value: `${metrics.avgWait}s`, color: '#3b82f6', icon: '⏱' },
    { label: 'Queue Length', value: metrics.queueLen, color: metrics.queueLen > 5 ? '#ef4444' : '#00d4aa', icon: '📋' },
    { label: 'Utilization', value: `${metrics.utilization}%`, color: utilColor, icon: '📊' },
    { label: 'Calls Served', value: metrics.served, color: '#a78bfa', icon: '✅' },
  ]

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 100 }}>
        <section style={{ padding: '60px 2rem 20px', maxWidth: 900, margin: '0 auto' }}>
          <p className="section-label" style={{ marginBottom: 16 }}>Interactive Demo</p>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: 20, letterSpacing: '-0.02em' }}>
            Live Queue <span className="gradient-text">Simulator</span>
          </h1>
          <p style={{ fontSize: 16, color: 'var(--c-muted)', maxWidth: 600, lineHeight: 1.8, marginBottom: 40 }}>
            Adjust agents, arrival rate, and service rate to see how the queue behaves in real time — a simplified interactive model of the DES study.
          </p>
        </section>

        <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }}>

          {/* Controls */}
          <div style={{
            background: 'var(--c-surface)', border: '1px solid var(--c-border)',
            borderRadius: 16, padding: '1.75rem', marginBottom: 24,
          }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, marginBottom: 20, color: 'var(--c-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Parameters</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
              {[
                { label: 'Number of Agents', value: agents, set: setAgents, min: 1, max: 10, unit: 'agents', color: '#00d4aa' },
                { label: 'Arrival Rate', value: arrivalRate, set: setArrivalRate, min: 1, max: 10, unit: 'calls/min', color: '#3b82f6' },
                { label: 'Service Rate', value: serviceRate, set: setServiceRate, min: 1, max: 10, unit: 'calls/min', color: '#f59e0b' },
              ].map((ctrl, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <label style={{ fontSize: 13, color: 'var(--c-muted)' }}>{ctrl.label}</label>
                    <span style={{ fontSize: 13, fontWeight: 700, color: ctrl.color, fontFamily: 'var(--font-display)' }}>
                      {ctrl.value} <span style={{ fontWeight: 400, color: 'var(--c-dim)', fontSize: 11 }}>{ctrl.unit}</span>
                    </span>
                  </div>
                  <input
                    type="range" min={ctrl.min} max={ctrl.max} value={ctrl.value}
                    onChange={e => { if (!running) ctrl.set(+e.target.value) }}
                    style={{ width: '100%', accentColor: ctrl.color, cursor: running ? 'not-allowed' : 'pointer' }}
                  />
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
              <button
                onClick={() => setRunning(r => !r)}
                className="btn-primary"
                style={{ background: running ? '#ef4444' : 'var(--c-accent)', color: '#0a0e1a' }}
              >
                {running ? '⏸ Pause' : '▶ Run Simulation'}
              </button>
              <button onClick={handleReset} className="btn-ghost">↺ Reset</button>
            </div>
          </div>

          {/* Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 24 }}>
            {metricCards.map((m, i) => (
              <div key={i} style={{
                background: 'var(--c-surface)', border: `1px solid ${m.color}30`,
                borderRadius: 14, padding: '1.25rem',
              }}>
                <div style={{ fontSize: 20, marginBottom: 8 }}>{m.icon}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 800, color: m.color, lineHeight: 1, marginBottom: 6 }}>{m.value}</div>
                <div style={{ fontSize: 12, color: 'var(--c-muted)' }}>{m.label}</div>
              </div>
            ))}
          </div>

          {/* Visual Queue */}
          <div style={{
            background: 'var(--c-surface)', border: '1px solid var(--c-border)',
            borderRadius: 16, padding: '1.75rem',
          }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, color: 'var(--c-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 20 }}>Agent Status</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {Array.from({ length: agents }, (_, i) => {
                const busy = i < Math.round((metrics.utilization / 100) * agents)
                return (
                  <div key={i} style={{
                    width: 56, height: 56, borderRadius: 12,
                    background: busy ? 'rgba(0,212,170,0.15)' : 'var(--c-surface2)',
                    border: `2px solid ${busy ? '#00d4aa' : 'var(--c-border)'}`,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.3s',
                  }}>
                    <span style={{ fontSize: 18 }}>🎧</span>
                    <span style={{ fontSize: 9, color: busy ? '#00d4aa' : 'var(--c-dim)', fontFamily: 'var(--font-display)', fontWeight: 700, marginTop: 2 }}>
                      {busy ? 'BUSY' : 'FREE'}
                    </span>
                  </div>
                )
              })}
            </div>

            <div style={{ marginTop: 20, padding: '12px 16px', background: 'var(--c-surface2)', borderRadius: 10, fontSize: 13, color: 'var(--c-muted)' }}>
              Simulation time: <strong style={{ color: 'var(--c-text)', fontFamily: 'var(--font-display)' }}>{metrics.time}s</strong>
              &nbsp;·&nbsp;
              Traffic intensity (ρ): <strong style={{ color: utilColor, fontFamily: 'var(--font-display)' }}>{(arrivalRate / (serviceRate * agents)).toFixed(2)}</strong>
              <span style={{ marginLeft: 8, fontSize: 11 }}>
                {arrivalRate / (serviceRate * agents) < 1 ? '✅ Stable system' : '⚠️ Overloaded'}
              </span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
