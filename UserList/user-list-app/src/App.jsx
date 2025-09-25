import React, { useEffect, useState } from 'react'

export default function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

 useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => {
      // Always wait at least 2.5s before hiding spinner
      setTimeout(() => {
        setUsers(data)
        setLoading(false)
      }, 2500)
    })
    .catch(() => setLoading(false))
}, [])


  return (
    <div className="app">
      <h1 className="title">User List</h1>

      {loading ? (
  <div className="spinner" role="status" aria-label="Loading">
    <div className="loader"></div>
  </div>
) : (
  <ul className="user-list">
    {users.map(user => (
      <li key={user.id} className="user-card">
        <span>{user.name}</span>
      </li>
    ))}
  </ul>
)}

    </div>
  )
}
