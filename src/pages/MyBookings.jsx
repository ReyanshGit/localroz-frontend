import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function MyBookings() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  // Book Karo button se workerID aata hai
  const params = new URLSearchParams(location.search)
  const workerID = params.get('workerID')

  const [showForm, setShowForm] = useState(!!workerID)
  const [form, setForm] = useState({
    worker_id: workerID ? parseInt(workerID) : '',
    work_date: '',
    description: '',
  })
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const res = await API.get('/bookings')
      setBookings(res.data.bookings)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleBook = async (e) => {
    e.preventDefault()
    setFormError('')
    setFormSuccess('')
    try {
      await API.post('/bookings', form)
      setFormSuccess('Booking request bhej di gayi! ✅')
      setShowForm(false)
      fetchBookings()
      navigate('/bookings')
    } catch (err) {
      setFormError(err.response?.data?.error || 'Booking fail ho gayi!')
    }
  }

  const handleStatusUpdate = async (id, status) => {
    try {
      await API.put(`/bookings/${id}`, { status })
      fetchBookings()
    } catch (err) {
      alert(err.response?.data?.error || 'Update fail ho gaya!')
    }
  }

  const statusColor = {
    pending: 'bg-yellow-100 text-yellow-700',
    accepted: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700',
    done: 'bg-blue-100 text-blue-700',
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">📅 Meri Bookings</h1>
        {user.role === 'employer' && (
          <button
            onClick={() => navigate('/search')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            + Nayi Booking
          </button>
        )}
      </div>

      {/* Booking Form */}
      {showForm && user.role === 'employer' && (
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-blue-100">
          <h2 className="font-semibold text-gray-800 mb-4">Nayi Booking Request</h2>

          {formError && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">
              ❌ {formError}
            </div>
          )}
          {formSuccess && (
            <div className="bg-green-50 text-green-600 px-4 py-3 rounded-lg mb-4 text-sm">
              {formSuccess}
            </div>
          )}

          <form onSubmit={handleBook} className="space-y-4">
            {/* Worker ID hidden field */}
            <input type="hidden" value={form.worker_id} />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Kaam ki Tarikh
              </label>
              <input
                type="date"
                value={form.work_date}
                onChange={(e) => setForm({ ...form, work_date: e.target.value })}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Kaam ka Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Kya kaam karna hai?"
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700"
            >
              Booking Bhejo
            </button>
          </form>
        </div>
      )}

      {/* Bookings List */}
      {loading ? (
        <div className="text-center text-gray-500 py-12">Loading...</div>
      ) : bookings.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          😔 Abhi koi booking nahi hai
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b.id} className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-semibold text-gray-800">
                    {user.role === 'employer'
                      ? `Worker: ${b.worker?.user?.name}`
                      : `Employer: ${b.employer?.name}`}
                  </p>
                  <p className="text-sm text-blue-600">{b.worker?.skill}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor[b.status]}`}>
                  {b.status.toUpperCase()}
                </span>
              </div>

              {/* Contact details — sirf accepted/done booking pe */}
              {(b.status === 'accepted' || b.status === 'done') && (
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '10px 14px', marginBottom: '10px' }}>
                  <p style={{ fontSize: '12px', fontWeight: 600, color: '#16a34a', marginBottom: '4px' }}>✅ Booking Accept Ho Gayi — Contact Karein:</p>
                  {user.role === 'employer' ? (
                    <p style={{ fontSize: '13px', color: '#166534' }}>
                      📞 Worker ka number: <strong>{b.worker?.user?.phone}</strong>
                    </p>
                  ) : (
                    <p style={{ fontSize: '13px', color: '#166534' }}>
                      📞 Employer ka number: <strong>{b.employer?.phone}</strong>
                    </p>
                  )}
                </div>
              )}

              <div className="text-sm text-gray-500 space-y-1 mb-4">
                <p>📅 Tarikh: {b.work_date}</p>
                <p>📝 {b.description}</p>
              </div>

              {/* Worker buttons */}
              {user.role === 'worker' && b.status === 'pending' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleStatusUpdate(b.id, 'accepted')}
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700"
                  >
                    ✅ Accept
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(b.id, 'rejected')}
                    className="flex-1 bg-red-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-600"
                  >
                    ❌ Reject
                  </button>
                </div>
              )}

              {/* Employer done button */}
              {user.role === 'employer' && b.status === 'accepted' && (
                <button
                  onClick={() => handleStatusUpdate(b.id, 'done')}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
                >
                  ✅ Done Mark Karo
                </button>
              )}

              {/* Rating button */}
              {user.role === 'employer' && b.status === 'done' && (
                <button
                  onClick={() => navigate(`/workers/${b.worker_id}/ratings?booking_id=${b.id}`)}
                  className="w-full border border-yellow-400 text-yellow-600 py-2 rounded-lg text-sm font-medium hover:bg-yellow-50"
                >
                  ⭐ Rating Do
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}