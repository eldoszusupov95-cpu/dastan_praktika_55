import { useReducer } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function coReducer(state, action) {
  switch (action.type) {
    case 'TYPE': return { ...state, type: action.v }
    case 'ADDR': return { ...state, addr: action.v }
    case 'COMMENT': return { ...state, comment: action.v }
    default: return state
  }
}

export default function CheckoutPage() {
  const { cart, cartTotal, placeOrder } = useApp()
  const navigate = useNavigate()
  const [s, dispatch] = useReducer(coReducer, { type:'delivery', addr:'', comment:'' })
  const freeDelivery = cartTotal >= 1000 || s.type === 'pickup'
  const total = freeDelivery ? cartTotal : cartTotal + 200

  const block = { background:'#fff', borderRadius:16, padding:'1.5rem', marginBottom:'1rem' }
  const inp   = { width:'100%', padding:'12px 14px', border:'1.5px solid #e8ddd0', borderRadius:10, fontSize:'0.93rem', fontFamily:'inherit' }

  return (
    <div style={{ maxWidth:720, margin:'0 auto', padding:'2rem 1.5rem', minHeight:'calc(100vh - 58px)' }}>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'2rem', fontWeight:700, marginBottom:'0.3rem' }}>Оформление заказа</h2>
      <p style={{ color:'#888', fontSize:'0.88rem', marginBottom:'2rem' }}>Заполните данные для доставки или выберите самовывоз</p>
      <div style={block}>
        <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>Тип получения</h3>
        <div style={{ display:'flex', gap:10 }}>
          {[['delivery','🚀 Доставка'],['pickup','🏃 Самовывоз']].map(([v, lbl]) => (
            <button key={v} onClick={() => dispatch({ type:'TYPE', v })} style={{ flex:1, padding:14, background: s.type===v ? '#1a1209' : '#fff', color: s.type===v ? '#fff' : '#555', border:`1.5px solid ${s.type===v ? '#1a1209' : '#e8ddd0'}`, borderRadius:10, fontSize:'0.93rem', fontWeight: s.type===v ? 600 : 400, cursor:'pointer' }}>{lbl}</button>
          ))}
        </div>
      </div>
      <div style={block}>
        {s.type === 'delivery' ? (
          <>
            <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>Адрес доставки</h3>
            <div style={{ marginBottom:'1rem' }}>
              <label style={{ display:'block', fontSize:'0.73rem', fontWeight:700, letterSpacing:'0.5px', color:'#888', marginBottom:6 }}>УЛИЦА, ДОМ, КВАРТИРА</label>
              <input style={inp} placeholder="ул. Пушкина, д.1, кв.5" value={s.addr} onChange={e => dispatch({ type:'ADDR', v:e.target.value })} />
            </div>
            <div>
              <label style={{ display:'block', fontSize:'0.73rem', fontWeight:700, letterSpacing:'0.5px', color:'#888', marginBottom:6 }}>КОММЕНТАРИЙ</label>
              <textarea style={{ ...inp, resize:'vertical', height:80 }} placeholder="Код домофона, этаж..." value={s.comment} onChange={e => dispatch({ type:'COMMENT', v:e.target.value })} />
            </div>
          </>
        ) : (
          <>
            <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>Самовывоз</h3>
            <p style={{ fontSize:'0.9rem', color:'#555', marginBottom:4 }}>📍 Москва, ул. Арбат, 12</p>
            <p style={{ fontSize:'0.9rem', color:'#555', marginBottom:4 }}>⏱ Готовность: 20–30 минут</p>
            <p style={{ fontSize:'0.9rem', color:'#555' }}>Ждём вас!</p>
          </>
        )}
      </div>
      <div style={block}>
        <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>Ваш заказ</h3>
        {cart.map(x => (
          <div key={x.id} style={{ display:'flex', justifyContent:'space-between', padding:'6px 0', fontSize:'0.9rem', color:'#444', borderBottom:'1px solid #f0e8df' }}>
            <span>{x.icon} {x.name} ×{x.qty}</span><span>{x.price * x.qty} ₽</span>
          </div>
        ))}
        <div style={{ display:'flex', justifyContent:'space-between', padding:'6px 0', fontSize:'0.9rem' }}><span>Доставка</span><span style={{ color:'#2e7d32' }}>{freeDelivery ? 'Бесплатно' : '200 ₽'}</span></div>
        <div style={{ display:'flex', justifyContent:'space-between', fontSize:'1.05rem', fontWeight:700, borderTop:'1.5px solid #e8ddd0', paddingTop:10, marginTop:6 }}>
          <span>Итого</span><span style={{ color:'#b8860b' }}>{total} ₽</span>
        </div>
      </div>
      <button onClick={() => { placeOrder({ type: s.type, address: s.type==='delivery' ? s.addr : 'Самовывоз', comment: s.comment }); navigate('/success') }} style={{ width:'100%', padding:16, background:'#b8860b', color:'#fff', borderRadius:10, fontSize:'1rem', fontWeight:600, cursor:'pointer' }}>✓ Подтвердить заказ</button>
    </div>
  )
}
