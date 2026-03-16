import { useReducer } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function formReducer(state, action) {
  if (action.type === 'SET') return { ...state, [action.k]: action.v }
  if (action.type === 'ERR') return { ...state, err: action.msg }
  return state
}

const S = {
  page: { minHeight:'calc(100vh - 58px)', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem', background:'#faf6f0' },
  card: { background:'#fff', borderRadius:20, padding:'2.5rem 2rem', width:'100%', maxWidth:420, boxShadow:'0 4px 28px rgba(0,0,0,0.08)', textAlign:'center' },
  label: { display:'block', fontSize:'0.75rem', fontWeight:700, letterSpacing:'0.5px', color:'#555', marginBottom:6, textAlign:'left' },
  input: { width:'100%', padding:'12px 14px', border:'1.5px solid #e8ddd0', borderRadius:10, fontSize:'0.93rem', fontFamily:'inherit' },
  btn: { width:'100%', padding:14, background:'#1a1209', color:'#fff', borderRadius:10, fontSize:'0.97rem', fontWeight:600, marginTop:8, cursor:'pointer' },
}

export default function RegisterPage() {
  const { register } = useApp()
  const navigate = useNavigate()
  const [state, dispatch] = useReducer(formReducer, { name:'', email:'', phone:'', password:'', password2:'', err:'' })
  const set = k => e => dispatch({ type:'SET', k, v: e.target.value })

  function submit() {
    if (!state.name || !state.email || !state.phone || !state.password) { dispatch({ type:'ERR', msg:'Заполните все поля' }); return }
    if (state.password !== state.password2) { dispatch({ type:'ERR', msg:'Пароли не совпадают' }); return }
    register(state.name, state.email, state.phone, state.password)
    navigate('/menu')
  }

  return (
    <div style={S.page}>
      <div style={S.card}>
        <div style={{ fontSize:'2.5rem', marginBottom:'0.8rem' }}>🍕</div>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.8rem', fontWeight:700, marginBottom:'0.3rem' }}>Создать аккаунт</h2>
        <p style={{ color:'#888', fontSize:'0.88rem', marginBottom:'1.8rem' }}>Регистрируйтесь и заказывайте</p>
        {state.err && <p style={{ background:'#fce4ec', color:'#c62828', fontSize:'0.85rem', padding:'8px 12px', borderRadius:8, marginBottom:'1rem', textAlign:'left' }}>{state.err}</p>}
        {[['name','ВАШЕ ИМЯ','text','Иван Петров'],['email','EMAIL','email','your@email.com'],['phone','ТЕЛЕФОН','tel','+7 999 123 45 67'],['password','ПАРОЛЬ','password','......'],['password2','ПОВТОРИТЕ ПАРОЛЬ','password','......']].map(([k,lbl,t,ph]) => (
          <div key={k} style={{ marginBottom:'1rem', textAlign:'left' }}>
            <label style={S.label}>{lbl}</label>
            <input style={S.input} type={t} placeholder={ph} value={state[k]} onChange={set(k)} />
          </div>
        ))}
        <button style={S.btn} onClick={submit}>Зарегистрироваться</button>
        <p style={{ marginTop:'1.2rem', fontSize:'0.85rem', color:'#888' }}>Уже есть аккаунт? <Link to="/login" style={{ color:'#b8860b', fontWeight:600, textDecoration:'none' }}>Войти</Link></p>
      </div>
    </div>
  )
}
