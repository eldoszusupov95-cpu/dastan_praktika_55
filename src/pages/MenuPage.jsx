import { useReducer } from 'react'
import { useApp } from '../context/AppContext'
import { MENU_ITEMS, CATEGORIES, TAG_COLORS } from '../data/menu'

function menuReducer(state, action) {
  if (action.type === 'SET_CAT') return { ...state, cat: action.cat }
  return state
}

export default function MenuPage() {
  const [state, dispatch] = useReducer(menuReducer, { cat: 'Все' })
  const { cart, addToCart, changeQty } = useApp()
  const items = state.cat === 'Все' ? MENU_ITEMS : MENU_ITEMS.filter(x => x.cat === state.cat)

  return (
    <div style={{ padding:'2rem 1.5rem', maxWidth:1000, margin:'0 auto', minHeight:'calc(100vh - 58px)' }}>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'2.2rem', fontWeight:700, marginBottom:'0.3rem' }}>Наше меню</h2>
      <p style={{ color:'#888', fontSize:'0.88rem', marginBottom:'1.5rem' }}>Выбирайте блюда и добавляйте в корзину</p>
      <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:'2rem' }}>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => dispatch({ type:'SET_CAT', cat:c })} style={{ background: state.cat===c ? '#1a1209' : 'transparent', color: state.cat===c ? '#fff' : '#555', border:`1.5px solid ${state.cat===c ? '#1a1209' : '#e0d5c8'}`, padding:'7px 18px', borderRadius:30, fontSize:'0.88rem', fontWeight: state.cat===c ? 600 : 400, cursor:'pointer' }}>{c}</button>
        ))}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16 }}>
        {items.map(item => {
          const inCart = cart.find(x => x.id === item.id)
          return (
            <div key={item.id} style={{ background:'#fff', borderRadius:16, overflow:'hidden', boxShadow:'0 2px 12px rgba(0,0,0,0.06)' }}>
              <div style={{ background:'#faf6f0', display:'flex', alignItems:'center', justifyContent:'center', height:160 }}>
                <span style={{ fontSize:'4.5rem' }}>{item.icon}</span>
              </div>
              <div style={{ padding:'1rem 1.1rem 1.2rem' }}>
                <div style={{ marginBottom:6, minHeight:22 }}>
                  {item.tags.map(t => {
                    const tc = TAG_COLORS[t] || { bg:'#eee', color:'#555' }
                    return <span key={t} style={{ background:tc.bg, color:tc.color, fontSize:'0.72rem', fontWeight:600, padding:'2px 8px', borderRadius:20, marginRight:4 }}>{t}</span>
                  })}
                </div>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.1rem', fontWeight:700, marginBottom:5 }}>{item.name}</h3>
                <p style={{ fontSize:'0.82rem', color:'#888', lineHeight:1.5, marginBottom:'1rem' }}>{item.desc}</p>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <span style={{ fontSize:'1.15rem', fontWeight:700 }}>{item.price} <small style={{ fontSize:'0.8rem', color:'#888', fontWeight:400 }}>₽</small></span>
                  {inCart ? (
                    <div style={{ display:'flex', alignItems:'center' }}>
                      <button onClick={() => changeQty(item.id,-1)} style={{ width:34, height:34, background:'#1a1209', color:'#fff', borderRadius:8, fontSize:'1.1rem', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>−</button>
                      <span style={{ width:36, textAlign:'center', fontWeight:700 }}>{inCart.qty}</span>
                      <button onClick={() => changeQty(item.id,+1)} style={{ width:34, height:34, background:'#1a1209', color:'#fff', borderRadius:8, fontSize:'1.1rem', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>+</button>
                    </div>
                  ) : (
                    <button onClick={() => addToCart(item)} style={{ background:'#1a1209', color:'#fff', padding:'9px 16px', borderRadius:8, fontSize:'0.85rem', fontWeight:600, cursor:'pointer' }}>+ В корзину</button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
