import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function OrdersPage() {
  const { orders } = useApp()
  const navigate = useNavigate()
  return (
    <div style={{ maxWidth:700, margin:'0 auto', padding:'2rem 1.5rem', minHeight:'calc(100vh - 58px)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'2rem' }}>
        <div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'2rem', fontWeight:700 }}>Мои заказы</h2>
          <p style={{ color:'#888', fontSize:'0.82rem' }}>История ваших заказов</p>
        </div>
        <button onClick={() => navigate('/menu')} style={{ background:'#b8860b', color:'#fff', padding:'9px 18px', borderRadius:10, fontWeight:600, fontSize:'0.88rem', cursor:'pointer' }}>+ Заказать</button>
      </div>
      {!orders.length ? (
        <div style={{ textAlign:'center', padding:'4rem 2rem', color:'#888' }}>
          <p style={{ fontSize:'2.5rem', marginBottom:8 }}>📋</p><p>Заказов пока нет</p>
        </div>
      ) : orders.map(o => (
        <div key={o.id} style={{ background:'#fff', borderRadius:14, padding:'1.2rem 1.3rem', marginBottom:'1rem', boxShadow:'0 2px 10px rgba(0,0,0,0.05)' }}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
            <span style={{ background:'#fff8e1', color:'#f57f17', border:'1px solid #ffe082', padding:'3px 10px', borderRadius:20, fontSize:'0.75rem', fontWeight:600 }}>Активен</span>
            <span style={{ fontSize:'0.76rem', color:'#888' }}>{o.date}</span>
          </div>
          <div style={{ fontSize:'0.85rem', color:'#555', marginBottom:10, lineHeight:1.5 }}>{o.items.map(x => `${x.icon} ${x.name} ×${x.qty}`).join(', ')}</div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.88rem', color:'#888' }}>
            <span>{o.delivery?.type==='pickup' ? '🏃 Самовывоз' : `🚀 ${o.delivery?.address}`}</span>
            <span style={{ fontWeight:700, color:'#b8860b' }}>{o.total} ₽</span>
          </div>
        </div>
      ))}
    </div>
  )
}
