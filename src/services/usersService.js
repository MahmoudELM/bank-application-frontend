import apiClient from '../services/api.js'

export const usersService = {
  async getAll(status) {
    const res = await apiClient.get(`/users?status=${status}`)
    return res.data
  },

  async approveUser(id, payload) {
    const res = await apiClient.post(`/users/${id}`, payload)
    return res.data
  },
  
  async searchIban(name) {
    const res = await apiClient.get('/users/search-iban', { params: { name } })
    return res.data
  },
}
