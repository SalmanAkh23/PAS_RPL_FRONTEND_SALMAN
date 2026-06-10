import axios from 'axios'
import { getToken } from './auth'

const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

const api = axios.create({ baseURL: apiBase })

api.interceptors.request.use(cfg => {
  const t = getToken()
  if(t) cfg.headers = { ...cfg.headers, Authorization: `Bearer ${t}` }
  return cfg
})

export default api
