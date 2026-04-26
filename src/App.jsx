import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import SearchWorkers from './pages/SearchWorkers'
import WorkerProfile from './pages/WorkerProfile'
import MyBookings from './pages/MyBookings'
import WorkerRatings from './pages/WorkerRatings'
import Landing from './pages/Landing'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" />
}

export default function App() {
  const location = useLocation()
  const hideNavbar = location.pathname === '/'

  return (
    <div className="min-h-screen bg-gray-50">
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={
          <ProtectedRoute><SearchWorkers /></ProtectedRoute>
        } />
        <Route path="/worker/profile" element={
          <ProtectedRoute><WorkerProfile /></ProtectedRoute>
        } />
        <Route path="/bookings" element={
          <ProtectedRoute><MyBookings /></ProtectedRoute>
        } />
        <Route path="/workers/:id/ratings" element={
          <ProtectedRoute><WorkerRatings /></ProtectedRoute>
        } />
      </Routes>
    </div>
  )
}