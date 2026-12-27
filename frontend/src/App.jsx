import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [status, setStatus] = useState('Checking backend...')

  useEffect(() => {
    fetch('/api/health')
      .then((response) => response.json())
      .then((data) => setStatus(data.message))
      .catch(() => setStatus('Backend is not responding'))
  }, [])

  return (
    <main className="setup-page">
      <p className="eyebrow">Development environment</p>
      <h1>Resto is ready for Stage 1</h1>
      <p>{status}</p>
    </main>
  )
}

export default App
