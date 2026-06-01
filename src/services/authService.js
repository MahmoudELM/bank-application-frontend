import apiClient from '../services/api.js'

async function login(data) {
  const res = await apiClient.post('/auth/login', data)
  return res.data
}

async function register(data) {
  const res = await apiClient.post('/auth/register', data)
  return res.data
}

async function me() {
  const res = await apiClient.get('/auth/me')
  return res.data
}

export default {
  login,
  register,
  me,
}
