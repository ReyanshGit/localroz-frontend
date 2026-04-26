import { useState, useEffect } from 'react'
import API from '../api/axios'

export default function WorkerProfile() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({})
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const res = await API.get('/worker/profile')
      setProfile(res.data.profile)
      setForm(res.data.profile)
    } catch (err) {
      setProfile(null)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      await API.put('/worker/profile', form)
      setMessage('Profile update ho gayi! ✅')
      setEditing(false)
      fetchProfile()
    } catch (err) {
      setMessage('Update fail ho gaya!')
    }
  }

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">👷 Meri Profile</h1>
        {profile && (
          <button
            onClick={() => setEditing(!editing)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            {editing ? 'Cancel' : '✏️ Edit'}
          </button>
        )}
      </div>

      {message && (
        <div className="bg-green-50 text-green-600 px-4 py-3 rounded-lg mb-6 text-sm">
          {message}
        </div>
      )}

      {profile && !editing ? (
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">{profile.user?.name}</h2>
              <p className="text-blue-600 font-medium">{profile.skill}</p>
            </div>
            <div className="flex gap-2">
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${profile.is_available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                {profile.is_available ? '✅ Available' : '❌ Busy'}
              </span>
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${profile.is_verified ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                }`}>
                {profile.is_verified ? '🔵 Verified' : 'Unverified'}
              </span>
            </div>
          </div>

          <div className="space-y-3 text-sm text-gray-600">
            <p>📍 {profile.area}, {profile.city}</p>
            <p>⏳ {profile.experience_years} saal ka experience</p>
            <p>💰 ₹{profile.daily_rate} / din</p>
            <p>📞 {profile.user?.phone}</p>
            {profile.bio && <p>📝 {profile.bio}</p>}
          </div>
        </div>
      ) : editing ? (
        <form onSubmit={handleUpdate} className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Skill</label>
            <input
              type="text"
              value={form.skill || ''}
              onChange={(e) => setForm({ ...form, skill: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input
                type="text"
                value={form.city || ''}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Area</label>
              <input
                type="text"
                value={form.area || ''}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Experience (saal)</label>
              <input
                type="number"
                value={form.experience_years || ''}
                onChange={(e) => setForm({ ...form, experience_years: parseInt(e.target.value) })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Daily Rate (₹)</label>
              <input
                type="number"
                value={form.daily_rate || ''}
                onChange={(e) => setForm({ ...form, daily_rate: parseFloat(e.target.value) })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
            <textarea
              value={form.bio || ''}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="available"
              checked={form.is_available || false}
              onChange={(e) => setForm({ ...form, is_available: e.target.checked })}
              className="w-4 h-4 text-blue-600"
            />
            <label htmlFor="available" className="text-sm text-gray-700">
              Main available hoon
            </label>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700"
          >
            Profile Save Karo
          </button>
        </form>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-800 mb-4">
            Apni Profile Banao 👷
          </h2>
          <form onSubmit={async (e) => {
            e.preventDefault()
            try {
              await API.post('/worker/profile', form)
              setMessage('Profile ban gayi! ✅')
              fetchProfile()
            } catch (err) {
              setMessage(err.response?.data?.error || 'Profile nahi bani!')
            }
          }} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Skill</label>
              <input
                type="text"
                value={form.skill || ''}
                onChange={(e) => setForm({ ...form, skill: e.target.value })}
                placeholder="Plumber, Electrician, Carpenter..."
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  value={form.city || ''}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Lucknow"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Area</label>
                <input
                  type="text"
                  value={form.area || ''}
                  onChange={(e) => setForm({ ...form, area: e.target.value })}
                  placeholder="Aliganj, Gomti Nagar..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience (saal)</label>
                <input
                  type="number"
                  value={form.experience_years || ''}
                  onChange={(e) => setForm({ ...form, experience_years: parseInt(e.target.value) })}
                  placeholder="5"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Daily Rate (₹)</label>
                <input
                  type="number"
                  value={form.daily_rate || ''}
                  onChange={(e) => setForm({ ...form, daily_rate: parseFloat(e.target.value) })}
                  placeholder="800"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
              <textarea
                value={form.bio || ''}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                placeholder="Apne baare mein kuch batao..."
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700"
            >
              Profile Banao
            </button>
          </form>
        </div>
      )}
    </div>
  )
}