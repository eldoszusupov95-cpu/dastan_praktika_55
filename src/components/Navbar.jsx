import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const C = {
  nav: { background:'#2c1a0e', height:58, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 2rem', position:'sticky', top:0, zIndex:100 },
  logo: { textDecoration:'none', fontFamily:"'Playfair Display', serif", fontSize:'1.15rem' },
  logoB: { color:'#fff', fontWeight:700 },
  logoR: { color:'#b8860b', fontWeight:700 },
  links: { display:'flex', gap:'1.5rem' },
  link: { color:'#ccc', textDecoration:'none', fontSize:'0.9rem' },
  actions: { display:'flex', alignItems:'center', gap:'0.8rem' },
  cartBtn: { background:'#b8860b', color:'#fff', padding:'7px 16px', borderRadius:20, fontSize:'0.85rem', fontWeight:600, display:'flex', alignItems:'center', gap:6, cursor:'pointer' },
  badge: { background:'#fff', color:'#b8860b', borderRadius:'50%', width:20, height:20, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.72rem', fontWeight:700 },
  user: { color:'#ccc', fontSize:'0.85rem' },
  loginLink: { color:'#fff', border:'1.5px solid #555', padding:'6px 16px', borderRadius:8, fontSize:'0.85rem', textDecoration:'none' },
  regLink: { background:'#b8860b', color:'#fff', padding:'7px 16px', borderRadius:8, fontSize:'0.85rem', fontWeight:600, textDecoration:'none' },
  logoutBtn: { background:'transparent', border:'1.5px solid #555', color:'#fff', padding:'6px 14px', borderRadius:8, fontSize:'0.85rem', cursor:'pointer' },
}

export default function Navbar() {
  const { user, logout, cartCount } = useApp()
  const navigate = useNavigate()
  return (
    <nav style={C.nav}>
      <Link to="/" style={C.logo}>
        <span style={C.logoB}>Bella</span><span style={C.logoR}> Ristorante</span>
      </Link>
      <div style={C.links}>
        <Link to="/" style={C.link}>Главная</Link>
        <Link to="/menu" style={C.link}>Меню</Link>
        {user && <Link to="/orders" style={C.link}>Мои заказы</Link>}
      </div>
      <div style={C.actions}>
        {user ? (
          <>
            {cartCount > 0 && (
              <button style={C.cartBtn} onClick={() => navigate('/cart')}>
                🛒 Корзина <span style={C.badge}>{cartCount}</span>
              </button>
            )}
            <span style={C.user}>👤 {user.name}</span>
            <button style={C.logoutBtn} onClick={() => { logout(); navigate('/') }}>Выйти</button>
          </>
        ) : (
          <>
            <Link to="/login" style={C.loginLink}>Войти</Link>
            <Link to="/register" style={C.regLink}>Регистрация</Link>
          </>
        )}
      </div>
    </nav>
  )
}
