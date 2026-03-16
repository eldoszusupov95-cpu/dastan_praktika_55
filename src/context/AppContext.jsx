import { createContext, useContext, useReducer, useEffect } from 'react'
import axios from 'axios'
import { API_URL } from '../data/menu'

const Ctx = createContext(null)

function load(k, def) {
  try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : def } catch { return def }
}

const init = {
  user:     load('br2_user', null),
  users:    load('br2_users', {}),
  cart:     [],
  orders:   load('br2_orders', []),
  apiUsers: [],
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_USER':    return { ...state, user: action.payload }
    case 'ADD_USER':    return { ...state, users: { ...state.users, [action.email]: action.user } }
    case 'SET_API':     return { ...state, apiUsers: action.payload }
    case 'ADD_ORDER':   return { ...state, orders: [action.order, ...state.orders], cart: [] }
    case 'ADD_CART': {
      const ex = state.cart.find(x => x.id === action.item.id)
      if (ex) return { ...state, cart: state.cart.map(x => x.id === action.item.id ? { ...x, qty: x.qty + 1 } : x) }
      return { ...state, cart: [...state.cart, { ...action.item, qty: 1 }] }
    }
    case 'CHG_QTY':
      return { ...state, cart: state.cart.map(x => x.id === action.id ? { ...x, qty: x.qty + action.delta } : x).filter(x => x.qty > 0) }
    case 'REM_CART':    return { ...state, cart: state.cart.filter(x => x.id !== action.id) }
    case 'LOGOUT':      return { ...state, user: null, cart: [] }
    default: return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, init)

  useEffect(() => { localStorage.setItem('br2_user', JSON.stringify(state.user)) }, [state.user])
  useEffect(() => { localStorage.setItem('br2_users', JSON.stringify(state.users)) }, [state.users])
  useEffect(() => { localStorage.setItem('br2_orders', JSON.stringify(state.orders)) }, [state.orders])
  useEffect(() => { axios.get(API_URL).then(r => dispatch({ type: 'SET_API', payload: r.data })).catch(() => {}) }, [])

  function register(name, email, phone, password) {
    const u = { name, email, phone, password, id: Date.now() }
    dispatch({ type: 'ADD_USER', email, user: u })
    dispatch({ type: 'SET_USER', payload: u })
    axios.post(API_URL, { name, email, phone }).catch(() => {})
    return u
  }

  function login(email, password) {
    const u = state.users[email]
    if (!u) return { ok: false, err: 'Пользователь не найден' }
    if (u.password !== password) return { ok: false, err: 'Неверный пароль' }
    dispatch({ type: 'SET_USER', payload: u }); return { ok: true }
  }

  function logout() { dispatch({ type: 'LOGOUT' }); localStorage.removeItem('br2_user') }

  function addToCart(item) { dispatch({ type: 'ADD_CART', item }) }
  function changeQty(id, delta) { dispatch({ type: 'CHG_QTY', id, delta }) }
  function removeFromCart(id) { dispatch({ type: 'REM_CART', id }) }

  function placeOrder(delivery) {
    const total = state.cart.reduce((s, x) => s + x.price * x.qty, 0)
    const order = { id: Date.now(), items: state.cart, total, delivery, status: 'active', date: new Date().toLocaleDateString('ru-RU') }
    dispatch({ type: 'ADD_ORDER', order })
    axios.post(API_URL, { orderTotal: total, delivery: delivery.type, user: state.user?.name }).catch(() => {})
    return order
  }

  const cartCount = state.cart.reduce((s, x) => s + x.qty, 0)
  const cartTotal = state.cart.reduce((s, x) => s + x.price * x.qty, 0)

  return (
    <Ctx.Provider value={{ ...state, cartCount, cartTotal, register, login, logout, addToCart, changeQty, removeFromCart, placeOrder }}>
      {children}
    </Ctx.Provider>
  )
}

export const useApp = () => useContext(Ctx)
