import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const STATS = [
  { icon:'⏱️', val:'30–45 минут', sub:'Среднее время доставки' },
  { icon:'🍽️', val:'60+ блюд',    sub:'В нашем меню' },
  { icon:'⭐', val:'4.9 рейтинг', sub:'Более 2000 отзывов' },
  { icon:'🥗', val:'Свежо и вкусно', sub:'Готовим каждый день' },
]

export default function HomePage() {
  const { user } = useApp()
  const nav = useNavigate()
  return (
    <div>
      <section style={{ background:'#2c1a0e', minHeight:'calc(100vh - 58px)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'4rem 2rem', color:'#fff' }}>
        <p style={{ letterSpacing:'4px', fontSize:'0.75rem', color:'#888', textTransform:'uppercase', marginBottom:'1.5rem' }}>ИТАЛЬЯНСКАЯ КУХНЯ · МОСКВА</p>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(2.8rem,7vw,4.5rem)', fontWeight:700, lineHeight:1.15, color:'#fff', marginBottom:'1.2rem' }}>
          Вкус <span style={{ color:'#b8860b' }}>Италии</span><br />у вас дома
        </h1>
        <p style={{ color:'#aaa', fontSize:'0.95rem', lineHeight:1.7, marginBottom:'2.5rem' }}>Свежие ингредиенты, традиционные рецепты и страсть к<br />кулинарии — в каждом блюде.</p>
        <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap', justifyContent:'center' }}>
          <button style={{ background:'#b8860b', color:'#fff', padding:'14px 36px', borderRadius:8, fontSize:'1rem', fontWeight:600 }} onClick={() => nav('/menu')}>Открыть меню</button>
          <button style={{ background:'transparent', border:'2px solid rgba(255,255,255,0.3)', color:'#fff', padding:'14px 36px', borderRadius:8, fontSize:'1rem' }} onClick={() => nav(user ? '/orders' : '/login')}>Мои заказы</button>
        </div>
      </section>
      <section style={{ background:'#fff', padding:'3rem 2rem', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:'2rem', maxWidth:900, margin:'0 auto' }}>
        {STATS.map((s, i) => (
          <div key={i} style={{ textAlign:'center' }}>
            <div style={{ fontSize:'2.5rem', marginBottom:'0.7rem' }}>{s.icon}</div>
            <div style={{ fontSize:'1.05rem', fontWeight:700, marginBottom:'4px' }}>{s.val}</div>
            <div style={{ fontSize:'0.82rem', color:'#888' }}>{s.sub}</div>
          </div>
        ))}
      </section>
    </div>
  )
}
