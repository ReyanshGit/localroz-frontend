import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-xl font-bold tracking-wide">
        🔧 LocalRoz
      </Link>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-sm text-blue-100">
              👋 {user.name} ({user.role})
            </span>
            <Link to="/search" className="hover:text-blue-200 text-sm">
              Search
            </Link>
            <Link to="/bookings" className="hover:text-blue-200 text-sm">
              Bookings
            </Link>
            {user.role === 'worker' && (
              <Link to="/worker/profile" className="hover:text-blue-200 text-sm">
                My Profile
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="bg-white text-blue-600 px-3 py-1 rounded text-sm font-medium hover:bg-blue-50"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-blue-200 text-sm">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-white text-blue-600 px-3 py-1 rounded text-sm font-medium hover:bg-blue-50"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}