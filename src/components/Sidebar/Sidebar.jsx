import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <aside className="w-1/8 min-h-screen overflow-y-scroll sticky top-4">
      {/* Logo */}
      <h1 className="text-2xl font-heading mb-6">Collectibl</h1>

      {/* Navigation Links */}
      <ul className="flex flex-col gap-4 font-body">
        <li>
          <Link to="/" style={{ color: "var(--color-text-primary)" }}>Home</Link>
        </li>
        <li>
          <Link to="/collections" style={{ color: "var(--color-text-primary)" }}>Collections</Link>
        </li>
        <li>
          <Link to="/profile" style={{ color: "var(--color-text-primary)" }}>Profile</Link>
        </li>
      </ul>
    </aside>
  )
}

export default Sidebar