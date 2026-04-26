import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import API from '../api/axios'

export default function SearchWorkers() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const [filters, setFilters] = useState({
    skill: searchParams.get('skill') || '',
    city: searchParams.get('city') || '',
    area: searchParams.get('area') || '',
  })
  const [workers, setWorkers] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  // Page load hone pe agar URL mein params hain toh auto search karo
  useEffect(() => {
    if (searchParams.get('skill') || searchParams.get('city') || searchParams.get('area')) {
      handleSearch()
    }
  }, [])

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  const handleSearch = async (e) => {
    e?.preventDefault()
    setLoading(true)
    setSearched(true)

    // Filters URL mein save karo
    const params = {}
    if (filters.skill) params.skill = filters.skill
    if (filters.city) params.city = filters.city
    if (filters.area) params.area = filters.area
    setSearchParams(params)

    try {
      const query = new URLSearchParams(params)
      const res = await API.get(`/workers?${query.toString()}`)
      setWorkers(res.data.workers)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleBook = (workerID) => {
    navigate(`/bookings?workerID=${workerID}`)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">🔍 Workers Dhundho</h1>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-sm p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Skill</label>
            <input
              type="text"
              name="skill"
              value={filters.skill}
              onChange={handleChange}
              placeholder="Plumber, Electrician..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input
              type="text"
              name="city"
              value={filters.city}
              onChange={handleChange}
              placeholder="Lucknow..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Area</label>
            <input
              type="text"
              name="area"
              value={filters.area}
              onChange={handleChange}
              placeholder="Aliganj, Gomti Nagar..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? 'Dhundh raha hai...' : '🔍 Search Karo'}
        </button>
      </form>

      {/* Results */}
      {searched && workers.length === 0 && !loading && (
        <div className="text-center text-gray-500 py-12">
          😔 Koi worker nahi mila — filter change karke try karo
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {workers.map((w) => (
          <div key={w.id} className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h2 className="font-semibold text-gray-800 text-lg">{w.user.name}</h2>
                <p className="text-blue-600 font-medium text-sm">{w.skill}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${w.is_available
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
                }`}>
                {w.is_available ? '✅ Available' : '❌ Busy'}
              </span>
            </div>

            <div className="text-sm text-gray-500 space-y-1 mb-4">
              <p>📍 {w.area}, {w.city}</p>
              <p>⏳ {w.experience_years} saal ka experience</p>
              <p>💰 ₹{w.daily_rate} / din</p>
              {w.bio && <p>📝 {w.bio}</p>}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleBook(w.id)}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
              >
                📅 Book Karo
              </button>
              <button
                onClick={() => navigate(`/workers/${w.id}/ratings`)}
                className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
              >
                ⭐ Ratings
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}