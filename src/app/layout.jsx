import './globals.css'

export const metadata = {
  title: 'CallSim — Queue Modeling in Call Centers',
  description: 'Modeling Queue Formation in Call Centers Using Discrete-Event Simulation by Ayuban & Balat',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
