import { useReducer } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function LoginPage() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [state, dispatch] = useReducer((s, a) => a.type === 'SET' ? { ...s, [a.k]: a.v } : { ...s, err: a.msg }, { email:'', password:'', err:'' })
  const set = k => e => dispatch({ type:'SET', k, v: e.target.value })

  function submit() {
    if (!state.email || !state.password) { dispatch({ msg:'Заполните все поля' }); return }
    const r = login(state.email, state.password)
    if (r.ok) navigate('/menu'); else dispatch({ msg: r.err })
  }

  const inp = { width:'100%', padding:'12px 14px', border:'1.5px solid #e8ddd0', borderRadius:10, fontSize:'0.93rem', fontFamily:'inherit' }
  return (
    <div style={{ minHeight:'calc(100vh - 58px)', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem', background:'#faf6f0' }}>
      <div style={{ background:'#fff', borderRadius:20, padding:'2.5rem 2rem', width:'100%', maxWidth:420, boxShadow:'0 4px 28px rgba(0,0,0,0.08)', textAlign:'center' }}>
        <div style={{ fontSize:'2.5rem', marginBottom:'0.8rem' }}>🍕</div>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.8rem', fontWeight:700, marginBottom:'0.3rem' }}>Войти</h2>
        <p style={{ color:'#888', fontSize:'0.88rem', marginBottom:'1.8rem' }}>Войдите в свой аккаунт</p>
        {state.err && <p style={{ background:'#fce4ec', color:'#c62828', fontSize:'0.85rem', padding:'8px 12px', borderRadius:8, marginBottom:'1rem', textAlign:'left' }}>{state.err}</p>}
        {[['email','EMAIL','email','your@email.com'],['password','ПАРОЛЬ','password','••••••']].map(([k,lbl,t,ph]) => (
          <div key={k} style={{ marginBottom:'1rem', textAlign:'left' }}>
            <label style={{ display:'block', fontSize:'0.75rem', fontWeight:700, letterSpacing:'0.5px', color:'#555', marginBottom:6 }}>{lbl}</label>
            <input style={inp} type={t} placeholder={ph} value={state[k]} onChange={set(k)} />
          </div>
        ))}
        <button style={{ width:'100%', padding:14, background:'#1a1209', color:'#fff', borderRadius:10, fontSize:'0.97rem', fontWeight:600, marginTop:8, cursor:'pointer' }} onClick={submit}>Войти</button>
        <p style={{ marginTop:'1.2rem', fontSize:'0.85rem', color:'#888' }}>Нет аккаунта? <Link to="/register" style={{ color:'#b8860b', fontWeight:600, textDecoration:'none' }}>Зарегистрироваться</Link></p>
      </div>
    </div>
  )
}
