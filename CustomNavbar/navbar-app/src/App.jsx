import React from 'react'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="page">
        <section className="hero">
          <h1>Welcome — Navbar Demo</h1>
          <p>Click links or use keyboard to navigate. The active link is highlighted using state.</p>
        </section>

        <section className="content">
          <h2>Content Area</h2>
          <p>This is a placeholder content area so you can see the active link styles on top.</p>
        </section>
      </main>
    </div>
  )
}
