import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div style={{ fontFamily: "'Noto Sans', sans-serif", background: '#FFFBF5', color: '#1A1A2E', overflowX: 'hidden' }}>

      {/* NAV */}
      <nav style={{ background: '#1A3C6E', padding: '0 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 20px rgba(0,0,0,0.2)' }}>
        <div style={{ color: '#fff', fontSize: '22px', fontWeight: 800 }}>🔧 LocalRoz</div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => navigate('/login')} style={{ border: '1.5px solid rgba(255,255,255,0.5)', color: '#fff', padding: '6px 18px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer', background: 'transparent' }}>Login</button>
          <button onClick={() => navigate('/register')} style={{ background: '#F4742B', color: '#fff', padding: '6px 18px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer', border: 'none', fontWeight: 600 }}>Register Karein</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: 'linear-gradient(135deg, #1A3C6E 0%, #2B5BA8 60%, #1e4d9e 100%)', minHeight: '88vh', display: 'flex', alignItems: 'center', padding: '60px 5%', gap: '40px' }}>
        <div style={{ maxWidth: '560px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(244,116,43,0.2)', border: '1px solid rgba(244,116,43,0.4)', color: '#F4742B', padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, marginBottom: '20px' }}>
            📍 Lucknow ka apna platform
          </div>
          <h1 style={{ fontSize: 'clamp(36px,5vw,56px)', fontWeight: 800, color: '#fff', lineHeight: 1.15, marginBottom: '16px' }}>
            Kaam Dhundho,{' '}
            <span style={{ color: '#F4742B' }}>Kaam Dilvao</span>
            {' '}— LocalRoz pe!
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '16px', lineHeight: 1.7, marginBottom: '32px' }}>
            Plumber, Electrician, Carpenter, Cook — Lucknow ke skilled workers ko directly hire karo. Koi middleman nahi, koi jhanjhat nahi.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/search')} style={{ background: '#F4742B', color: '#fff', padding: '13px 28px', borderRadius: '10px', fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer', boxShadow: '0 4px 20px rgba(244,116,43,0.4)' }}>
              🔍 Worker Dhundho
            </button>
            <button onClick={() => navigate('/register')} style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', padding: '13px 28px', borderRadius: '10px', fontSize: '15px', fontWeight: 600, border: '1.5px solid rgba(255,255,255,0.3)', cursor: 'pointer' }}>
              👷 Worker Banke Judo
            </button>
          </div>
        </div>

        {/* Worker Cards */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '20px', padding: '24px', width: '300px' }}>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px', marginBottom: '12px', fontWeight: 600, letterSpacing: '1px' }}>AVAILABLE WORKERS</p>
            {[
              { emoji: '🔧', name: 'Ramesh Kumar', skill: 'Plumber · Aliganj', rate: '₹800/din' },
              { emoji: '⚡', name: 'Suresh Verma', skill: 'Electrician · Gomti Nagar', rate: '₹900/din' },
              { emoji: '🪵', name: 'Mohan Lal', skill: 'Carpenter · Hazratganj', rate: '₹750/din' },
            ].map((w, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.08)', borderRadius: '12px', marginBottom: '10px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(244,116,43,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>{w.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: '#fff', fontWeight: 600, fontSize: '13px' }}>{w.name}</div>
                  <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px' }}>{w.skill}</div>
                </div>
                <div style={{ color: '#F4742B', fontWeight: 700, fontSize: '13px' }}>{w.rate}</div>
              </div>
            ))}
            <div style={{ textAlign: 'center', marginTop: '8px' }}>
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px' }}>+ aur workers available hain</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div style={{ background: '#fff', padding: '36px 5%', display: 'flex', justifyContent: 'center', gap: '0', borderBottom: '1px solid #f0f0f0', flexWrap: 'wrap' }}>
        {[
          { num: '500+', label: 'Registered Workers' },
          { num: '1200+', label: 'Successful Bookings' },
          { num: '4.8 ⭐', label: 'Average Rating' },
          { num: 'Lucknow', label: 'Abhi Available' },
        ].map((s, i) => (
          <div key={i} style={{ textAlign: 'center', padding: '0 40px', borderRight: i < 3 ? '1px solid #eee' : 'none' }}>
            <div style={{ fontSize: '34px', fontWeight: 800, color: '#F4742B' }}>{s.num}</div>
            <div style={{ color: '#6B7280', fontSize: '13px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* HOW IT WORKS */}
      <section style={{ padding: '70px 5%' }}>
        <div style={{ color: '#F4742B', fontSize: '12px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>Kaise Kaam Karta Hai</div>
        <h2 style={{ fontSize: 'clamp(26px,3vw,36px)', fontWeight: 800, color: '#1A3C6E', marginBottom: '12px' }}>Sirf 3 Steps mein kaam ho jaata hai</h2>
        <p style={{ color: '#6B7280', fontSize: '15px', marginBottom: '48px' }}>Koi phone call nahi, koi bargaining nahi.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          {[
            { num: '1', icon: '🔍', title: 'Worker Dhundho', desc: 'Skill, city, aur area ke hisaab se available workers search karo. Unka experience, rate, aur ratings dekho.' },
            { num: '2', icon: '📅', title: 'Booking Bhejo', desc: 'Pasand aaya worker? Booking request bhejo — date aur kaam ka description likhke. Worker accept karega.' },
            { num: '3', icon: '⭐', title: 'Rating Do', desc: 'Kaam ho jaane ke baad worker ko rating do. Isse dusre log bhi sahi worker chunne mein madad milti hai.' },
          ].map((s, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: '18px', padding: '28px', border: '1px solid #eee' }}>
              <div style={{ width: '40px', height: '40px', background: '#FFF0E8', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#F4742B', fontSize: '18px', marginBottom: '16px' }}>{s.num}</div>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '16px', color: '#1A3C6E', marginBottom: '8px' }}>{s.title}</div>
              <div style={{ color: '#6B7280', fontSize: '13px', lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section style={{ padding: '60px 5%', background: '#f9f7f4' }}>
        <h2 style={{ fontSize: 'clamp(24px,3vw,34px)', fontWeight: 800, color: '#1A3C6E', textAlign: 'center', marginBottom: '40px' }}>Har tarah ka kaam milega</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '16px' }}>
          {[
            { emoji: '🔧', name: 'Plumber' },
            { emoji: '⚡', name: 'Electrician' },
            { emoji: '🪵', name: 'Carpenter' },
            { emoji: '🎨', name: 'Painter' },
            { emoji: '🍳', name: 'Cook' },
            { emoji: '🧹', name: 'Cleaning' },
            { emoji: '🚗', name: 'Driver' },
            { emoji: '🏗️', name: 'Mason' },
          ].map((s, i) => (
            <div key={i} style={{ background: '#fff', border: '1px solid #eee', borderRadius: '14px', padding: '20px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>{s.emoji}</div>
              <div style={{ fontWeight: 600, fontSize: '13px', color: '#1A3C6E' }}>{s.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 5%', textAlign: 'center', background: 'linear-gradient(135deg, #F4742B 0%, #e05e1a 100%)' }}>
        <h2 style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>Aaj hi shuru karo — bilkul free!</h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '16px', marginBottom: '36px' }}>Worker ho ya ghar wale — LocalRoz pe account banao!</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/search')} style={{ background: '#fff', color: '#F4742B', padding: '14px 32px', borderRadius: '10px', fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>🔍 Worker Dhundho</button>
          <button onClick={() => navigate('/register')} style={{ background: 'transparent', color: '#fff', padding: '14px 32px', borderRadius: '10px', fontSize: '15px', fontWeight: 600, border: '2px solid rgba(255,255,255,0.5)', cursor: 'pointer' }}>👷 Register Karo</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#1A1A2E', padding: '28px 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ color: '#fff', fontSize: '18px', fontWeight: 800 }}>🔧 LocalRoz</div>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>Lucknow ka apna kaam ka platform · Built with ❤️ by Reyansh</p>
      </footer>

    </div>
  )
}