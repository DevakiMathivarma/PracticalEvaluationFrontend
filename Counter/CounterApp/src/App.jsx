import React, { useState, useCallback } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  const inc = useCallback(() => setCount(c => c + 1), [])
  const dec = useCallback(() => setCount(c => c - 1), [])
  const reset = useCallback(() => setCount(0), [])

  const message =
    count < 0 ? 'Low Count' : count > 10 ? 'High Count' : ''

  return (
    <main className="app">
      <header className="hero">
        <h1 className="title">Reactive Counter</h1>
        <p className="subtitle">Simple counter with +, − and Reset. Message appears for low/high values.</p>
      </header>

      <section className="card" aria-labelledby="counter-heading">
        <div className="count-area" role="status" aria-live="polite">
          <div id="counter-heading" className="count-label">Current value</div>

          <div className={`count-bubble ${message ? 'count-bubble--alert' : ''}`} aria-hidden="false" >
            <span className="count-number" data-value={count}>{count}</span>
          </div>

          <div className="message" aria-hidden={message ? 'false' : 'true'}>
            {message && <span className={`flag ${message === 'Low Count' ? 'flag--low' : 'flag--high'}`}>{message}</span>}
          </div>
        </div>

        <div className="controls" role="group" aria-label="Counter controls">
          <button className="btn btn-ghost" onClick={dec} aria-label="Decrement" title="Decrement">−</button>
          <button className="btn btn-primary" onClick={inc} aria-label="Increment" title="Increment">+</button>
          <button className="btn btn-reset" onClick={reset} aria-label="Reset" title="Reset">Reset</button>
        </div>
      </section>

      <footer className="meta">
        <small>Tip: Use mouse or keyboard (Enter/Space) to operate buttons.</small>
      </footer>
    </main>
  )
}
