import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function SuccessPage() {
  const { orders } = useApp()
  const navigate = useNavigate()
  const latest = orders[0]
  return (
    <div style={{ minHeight:'calc(100vh - 58px)', display:'flex', alignItems:'center', justifyContent:'center', background:'#faf6f0', padding:'2rem' }}>
      <div style={{ background:'#fff', borderRadius:20, padding:'3rem 2rem', textAlign:'center', maxWidth:400, width:'100%', boxShadow:'0 4px 24px rgba(0,0,0,0.08)' }}>
        <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>🎉</div>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.8rem', fontWeight:700, marginBottom:'0.8rem' }}>Заказ принят!</h2>
        {latest && <>
          <p style={{ color:'#888', fontSize:'0.9rem', marginBottom:'0.3rem' }}>{latest.items.map(x => x.name).join(', ')}</p>
          <p style={{ fontSize:'1.2rem', fontWeight:700, color:'#b8860b', marginBottom:'0.3rem' }}>{latest.total} ₽</p>
        </>}
        <div style={{ display:'flex', flexDirection:'column', gap:10, marginTop:'1.8rem' }}>
          <button onClick={() => navigate('/orders')} style={{ background:'#b8860b', color:'#fff', padding:13, borderRadius:10, fontWeight:600, cursor:'pointer' }}>Мои заказы</button>
          <button onClick={() => navigate('/menu')} style={{ background:'transparent', border:'1.5px solid #e8ddd0', color:'#1a1209', padding:12, borderRadius:10, cursor:'pointer' }}>Заказать ещё</button>
        </div>
      </div>
    </div>
  )
}
