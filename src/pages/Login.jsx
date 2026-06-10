import React, { useState } from 'react'
import api from '../api/axios'
import { saveAuth } from '../auth'

import { useNavigate, Link } from 'react-router-dom'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [err,setErr]=useState(null)
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      const res = await api.post('/auth/login', { email, password })

      // expected { token, user }
      saveAuth(res.data.token, res.data.user)
      nav('/dashboard')
    }catch(e){
      setErr(e.response?.data?.message || e.message)
    }
  }

  return (
    <div className="app">
      <div className="card">
        <div className="header">
          <h1>Protected Task Manager</h1>
          <p>Login untuk mengelola tugas Anda sendiri secara aman.</p>
        </div>

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Masukkan password" />
          </div>
          <button type="submit" className="primary">Login</button>
          {err && <p className="message">{err}</p>}
        </form>

        <p className="footer-text">Belum punya akun? <Link to="/register">Daftar sekarang</Link></p>
      </div>
    </div>
  )
}
