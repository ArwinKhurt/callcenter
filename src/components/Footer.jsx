export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--c-border)',
      padding: '3rem 2rem',
      textAlign: 'center',
      color: 'var(--c-dim)',
      fontSize: 14,
      fontFamily: 'var(--font-body)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
          <div style={{
            width: 24, height: 24, borderRadius: 6,
            background: 'linear-gradient(135deg, #00d4aa, #3b82f6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="8" width="2" height="6" rx="1" fill="white" opacity="0.7"/>
              <rect x="5" y="5" width="2" height="9" rx="1" fill="white"/>
              <rect x="8" y="2" width="2" height="12" rx="1" fill="white"/>
              <rect x="11" y="6" width="2" height="8" rx="1" fill="white"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--c-muted)', fontSize: 15 }}>CallSim</span>
        </div>
        <p style={{ marginBottom: 4 }}>
          Modeling Queue Formation in Call Centers Using Discrete-Event Simulation
        </p>
        <p>
          Ayuban, Arwin Khurt &nbsp;·&nbsp; Balat, Laurence &nbsp;·&nbsp; 2025
        </p>
      </div>
    </footer>
  )
}
