// src/services/auth.js
import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
})

export async function login(email, password) {
  const res = await API.post('/login', { email, password })
  localStorage.setItem('token', res.data.access_token)
  return res.data
}

export async function getUser() {
  const token = localStorage.getItem('token')
  if (!token) throw new Error('No token')

  const res = await API.get('/me', {
    headers: { Authorization: `Bearer ${token}` },
  })
  return res.data
}

export async function logout() {
  const token = localStorage.getItem('token')
  await API.post('/logout', {}, {
    headers: { Authorization: `Bearer ${token}` },
  })
  localStorage.removeItem('token')
}
