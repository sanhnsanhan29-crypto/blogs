
import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <nav className="bg-slate-800 text-white px-4 py-3 flex justify-between">
      <Link to="/" className="font-bold text-lg">My Blog</Link>
      <div className="space-x-4">
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  )
}
