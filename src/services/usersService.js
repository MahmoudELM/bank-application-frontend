import apiClient from '../services/api.js'

export const usersService = {
  async getCustomersWithoutAccounts() {
    const res = await apiClient.get('/users/customers-without-accounts')
    return res.data
  },

  async getAll(status) {
    const res = await apiClient.get('/users', {
      params: status ? { status } : {},
    })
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
