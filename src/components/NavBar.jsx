import React from 'react'
import { Link } from 'react-router'
import { useAuth } from '../contexts/AuthContext'

const NavBar = () => {
  const { user, logout } = useAuth()

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">
        Superhero App
      </Link>
      <div className="flex items-center space-x-4">
        {
          user ? (
            <>
              <span className="text-sm">Welcome, {user.name || user.email}</span>
              <button onClick={logout} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm hover:underline">Login</Link>
              <Link to="/register" className="text-sm hover:underline">Register</Link>
            </>
          )
        }


      </div>

    </nav>
  )
}

export default NavBar