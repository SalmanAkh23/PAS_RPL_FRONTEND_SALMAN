import React, { useState } from 'react'
import api from '../api/axios'
import { useNavigate, Link } from 'react-router-dom'


export default function Register(){
  const [email,setEmail]=useState('')
  const [name,setName]=useState('')
  const [password,setPassword]=useState('')
  const [err,setErr]=useState(null)
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      const res = await api.post('/auth/register', { name, email, password })
      // auto-login: save token and user, then go to dashboard
      import('../auth').then(({ saveAuth }) => {
        saveAuth(res.data.token, res.data.user)
        nav('/dashboard')
      })
    }catch(e){
      setErr(e.response?.data?.message || e.message)
    }
  }

  return (
    <div className="app">
      <div className="card">
        <div className="header">
          <h1>Buat Akun Baru</h1>
          <p>Daftar untuk mulai menggunakan Protected Task Manager.</p>
        </div>

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Nama</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Nama lengkap" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimal 6 karakter" />
          </div>
          <button type="submit" className="primary">Register</button>
          {err && <p className="message">{err}</p>}
        </form>

        <p className="footer-text">Sudah punya akun? <Link to="/login">Masuk</Link></p>
      </div>
    </div>
  )
}
