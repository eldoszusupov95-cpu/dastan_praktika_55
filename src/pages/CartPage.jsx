import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function CartPage() {
  const { cart, cartTotal, changeQty, removeFromCart } = useApp()
  const navigate = useNavigate()
  const freeDelivery = cartTotal >= 1000
  const total = freeDelivery ? cartTotal : cartTotal + 200

  if (!cart.length) return (
    <div style={{ textAlign:'center', padding:'5rem 2rem' }}>
      <p style={{ fontSize:'3rem' }}>🛒</p>
      <p style={{ fontSize:'1rem', color:'#888', margin:'0.5rem 0 1.5rem' }}>Корзина пуста</p>
      <button onClick={() => navigate('/menu')} style={{ background:'#b8860b', color:'#fff', padding:'12px 28px', borderRadius:10, fontWeight:600, cursor:'pointer' }}>Открыть меню</button>
    </div>
  )

  return (
    <div style={{ maxWidth:720, margin:'0 auto', padding:'2rem 1.5rem', minHeight:'calc(100vh - 58px)' }}>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'2rem', fontWeight:700, marginBottom:'1.5rem' }}>Корзина</h2>
      {cart.map(item => (
        <div key={item.id} style={{ background:'#fff', borderRadius:14, padding:'1rem 1.2rem', marginBottom:10, display:'flex', alignItems:'center', gap:'1rem' }}>
          <span style={{ fontSize:'2.2rem' }}>{item.icon}</span>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:600, fontSize:'0.95rem' }}>{item.name}</div>
            <div style={{ fontSize:'0.8rem', color:'#888', marginTop:2 }}>{item.price} ₽ × {item.qty}</div>
          </div>
          <div style={{ display:'flex', alignItems:'center' }}>
            <button onClick={() => changeQty(item.id,-1)} style={{ width:32, height:32, background:'#1a1209', color:'#fff', borderRadius:6, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>−</button>
            <span style={{ width:32, textAlign:'center', fontWeight:700 }}>{item.qty}</span>
            <button onClick={() => changeQty(item.id,+1)} style={{ width:32, height:32, background:'#1a1209', color:'#fff', borderRadius:6, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>+</button>
          </div>
          <span style={{ fontWeight:700, minWidth:70, textAlign:'right' }}>{item.price * item.qty} ₽</span>
          <button onClick={() => removeFromCart(item.id)} style={{ background:'#fce4ec', color:'#c62828', width:32, height:32, borderRadius:8, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>✕</button>
        </div>
      ))}
      <div style={{ background:'#fff', borderRadius:14, padding:'1.5rem', marginTop:'1rem' }}>
        {[['Сумма заказа', `${cartTotal} ₽`], ['Доставка', freeDelivery ? 'Бесплатно' : '200 ₽']].map(([k, v]) => (
          <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', fontSize:'0.93rem', color: k==='Доставка' && freeDelivery ? '#2e7d32' : '#444' }}>
            <span>{k}</span><span style={{ color: k==='Доставка' && freeDelivery ? '#2e7d32' : undefined }}>{v}</span>
          </div>
        ))}
        {freeDelivery && <p style={{ fontSize:'0.85rem', color:'#2e7d32', margin:'4px 0' }}>🎉 Бесплатная доставка!</p>}
        <div style={{ display:'flex', justifyContent:'space-between', fontSize:'1.05rem', fontWeight:700, borderTop:'1.5px solid #e8ddd0', paddingTop:12, marginTop:8 }}>
          <span>Итого</span><span style={{ color:'#b8860b' }}>{total} ₽</span>
        </div>
        <button onClick={() => navigate('/checkout')} style={{ width:'100%', padding:14, background:'#b8860b', color:'#fff', borderRadius:10, fontSize:'1rem', fontWeight:600, marginTop:'1.2rem', cursor:'pointer' }}>Оформить заказ →</button>
      </div>
    </div>
  )
}
