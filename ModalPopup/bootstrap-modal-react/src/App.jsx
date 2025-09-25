import React, { useRef, useState } from 'react'
import { Modal } from 'bootstrap'

export default function App() {
  const [form, setForm] = useState({ name: '', email: '' })
  const [submitted, setSubmitted] = useState(null)
  const modalRef = useRef(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // Save the submitted data for display
    setSubmitted({ name: form.name.trim(), email: form.email.trim() })
    // Close bootstrap modal programmatically
    const modalEl = modalRef.current
    if (modalEl) {
      const bsModal = Modal.getInstance(modalEl) || new Modal(modalEl)
      bsModal.hide()
    }
    // optional: reset form fields
    setForm({ name: '', email: '' })
  }

  return (
    <div className="app-root">
      <header className="hero">
        <h1>Bootstrap Modal — React Example</h1>
        <p className="lead">Click the button to open the modal, submit name &amp; email, and see results below.</p>
      </header>

      <main className="container-center">
        <div className="controls">
          <button
            type="button"
            className="btn btn-primary btn-open"
            data-bs-toggle="modal"
            data-bs-target="#contactModal"
          >
            Open Contact Modal
          </button>
        </div>

        <div className="result-area" aria-live="polite">
          {submitted ? (
            <div className="result-card fade-in">
              <h3>Submitted Data</h3>
              <p><strong>Name:</strong> {submitted.name || <span className="muted">—</span>}</p>
              <p><strong>Email:</strong> {submitted.email || <span className="muted">—</span>}</p>
            </div>
          ) : (
            <div className="empty-note">No submission yet. Open the modal to submit.</div>
          )}
        </div>
      </main>

      {/* Bootstrap Modal markup */}
      <div
        className="modal fade"
        id="contactModal"
        tabIndex="-1"
        aria-labelledby="contactModalLabel"
        aria-hidden="true"
        ref={modalRef}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content custom-modal">
            <div className="modal-header">
              <h5 className="modal-title" id="contactModalLabel">Contact</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-control"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-control"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="submit" className="btn btn-primary">Submit</button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </div>
  )
}
