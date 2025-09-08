import React, { useState } from 'react'
import AdminPanel from './components/AdminPanel.jsx'

export default function App(){
  // Always admin
  const [isAdmin] = useState(true)

  return (
    <div className="app">
      <h1 className="title">🎡 Spin the Wheel — Admin</h1>
      <AdminPanel isAdmin={isAdmin} />
    </div>
  )
}
