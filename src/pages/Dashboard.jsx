import React, { useEffect, useState } from 'react'
import api from '../api/axios'


import { getUser, clearAuth } from '../auth'
import { useNavigate } from 'react-router-dom'

export default function Dashboard(){
  const [tasks,setTasks]=useState([])
  const [loading,setLoading]=useState(true)
  const [message,setMessage]=useState(null)
  const user = getUser()
  const nav = useNavigate()

  useEffect(()=>{
    if(!user) { nav('/login'); return }
    fetchTasks()
  }, [])

  async function fetchTasks(){
    setLoading(true)
    try{
      const res = await api.get('/tasks')
      setTasks(res.data)
    }catch(e){
      console.error(e)
    }finally{ setLoading(false) }
  }

  async function addTask(){
    const title = prompt('Task title')
    if(title === null) return // user cancelled
    const t = (title || '').trim()
    if(!t){
      setMessage('Judul task tidak boleh kosong')
      setTimeout(()=>setMessage(null),3000)
      return
    }
    try{
      await api.post('/tasks', { title: t })
      setMessage('Task berhasil ditambahkan')
      fetchTasks()
      setTimeout(()=>setMessage(null),3000)
    }catch(e){
      console.error(e)
      setMessage('Gagal menambahkan task')
      setTimeout(()=>setMessage(null),3000)
    }
  }

  async function del(id){
    if(!confirm('Hapus task?')) return
    await api.delete(`/tasks/${id}`)
    fetchTasks()
  }

  function logout(){
    clearAuth()
    nav('/login')
  }

  return (
    <div className="app">
      <div className="card">
        <div className="action-row">
          <div>
            <h1>Dashboard</h1>
            <p>Hai, {user?.name || user?.email}. Kelola tugasmu dengan aman.</p>
          </div>
          <button className="outline" onClick={logout}>Logout</button>
        </div>

        <div className="action-row">
          <button className="primary" onClick={addTask}>Tambah Task</button>
          <button className="outline" onClick={fetchTasks}>Muat Ulang</button>
        </div>

        {message && <p className="message">{message}</p>}

        {loading ? <p>Loading...</p> : (
          <ul className="task-list">
            {tasks.map(t => (
              <li className="task-item" key={t.id}>
                <span>{t.title}</span>
                <button onClick={() => del(t.id)}>Hapus</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
