import React, { useState } from 'react'

const LINKS = [
  { id: 'home', label: 'Home', href: '#' },
  { id: 'projects', label: 'Projects', href: '#' },
  { id: 'about', label: 'About', href: '#' },
  { id: 'contact', label: 'Contact', href: '#' },
]

export default function Navbar() {
  const [active, setActive] = useState('home')

  return (
    <header className="site-header">
      <div className="nav-container">
        <div className="brand" aria-hidden="true">
          <strong>Brand</strong>
        </div>

        <nav aria-label="Primary" className="nav">
          <ul className="nav-list">
            {LINKS.map(link => {
              const isActive = active === link.id
              return (
                <li key={link.id} className="nav-item">
                  <a
                    href={link.href}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault()
                      setActive(link.id)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActive(link.id)
                      }
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    role="link"
                    tabIndex="0"
                  >
                    <span className="nav-label">{link.label}</span>
                    <span className="nav-underline" aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
