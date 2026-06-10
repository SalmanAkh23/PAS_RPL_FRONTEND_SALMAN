export const TOKEN_KEY = 'token'
export const USER_KEY = 'uas_user'

export function saveAuth(token, user){
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function clearAuth(){
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function getToken(){
  return localStorage.getItem(TOKEN_KEY)
}

export function getUser(){
  const s = localStorage.getItem(USER_KEY)
  return s ? JSON.parse(s) : null
}

