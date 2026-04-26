import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function WorkerRatings() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    booking_id: searchParams.get('booking_id') || '',
    score: 5,
    comment: ''
  })
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')

  useEffect(() => {
    fetchRatings()
  }, [])

  const fetchRatings = async () => {
    try {
      const res = await API.get(`/workers/${id}/ratings`)
      setData(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setFormSuccess('')
    try {
      await API.post('/ratings', {
        booking_id: parseInt(form.booking_id),
        score: parseInt(form.score),
        comment: form.comment,
      })
      setFormSuccess('Rating de di gayi! ⭐')
      setShowForm(false)
      fetchRatings()
    } catch (err) {
      setFormError(err.response?.data?.error || 'Rating fail ho gayi!')
    }
  }

  const stars = (score) => '⭐'.repeat(score)

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">⭐ Worker Ratings</h1>

      {/* Summary */}
      {data && (
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 flex items-center gap-6">
          <div className="text-center">
            <p className="text-4xl font-bold text-yellow-500">
              {data.average_score.toFixed(1)}
            </p>
            <p className="text-sm text-gray-500 mt-1">Average Score</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-blue-600">{data.total_ratings}</p>
            <p className="text-sm text-gray-500 mt-1">Total Ratings</p>
          </div>
          {user.role === 'employer' && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="ml-auto bg-yellow-400 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-yellow-500"
            >
              ⭐ Rating Do
            </button>
          )}
        </div>
      )}

      {/* Rating Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-yellow-100">
          <h2 className="font-semibold text-gray-800 mb-4">Nayi Rating</h2>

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

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Booking ID hidden field */}
            <input type="hidden" value={form.booking_id} />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Score (1-5)
              </label>
              <select
                value={form.score}
                onChange={(e) => setForm({ ...form, score: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                <option value={5}>⭐⭐⭐⭐⭐ — Excellent</option>
                <option value={4}>⭐⭐⭐⭐ — Bahut Achha</option>
                <option value={3}>⭐⭐⭐ — Theek Hai</option>
                <option value={2}>⭐⭐ — Thoda Kharab</option>
                <option value={1}>⭐ — Bilkul Nahi</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Comment
              </label>
              <textarea
                value={form.comment}
                onChange={(e) => setForm({ ...form, comment: e.target.value })}
                placeholder="Kaam kaisa laga?"
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-yellow-400 text-white py-2.5 rounded-lg font-medium hover:bg-yellow-500"
            >
              Rating Submit Karo
            </button>
          </form>
        </div>
      )}

      {/* Ratings List */}
      {data?.ratings?.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          😔 Abhi koi rating nahi hai
        </div>
      ) : (
        <div className="space-y-4">
          {data?.ratings?.map((r) => (
            <div key={r.id} className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
              <div className="flex justify-between items-start mb-2">
                <p className="font-medium text-gray-800">{r.employer?.name}</p>
                <span className="text-yellow-500 text-lg">{stars(r.score)}</span>
              </div>
              <p className="text-sm text-gray-600">{r.comment}</p>
              <p className="text-xs text-gray-400 mt-2">
                {new Date(r.created_at).toLocaleDateString('hi-IN')}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}