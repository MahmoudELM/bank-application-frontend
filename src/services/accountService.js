import apiClient from '@/services/api'

export const accountService = {
  async getCustomerAccounts(params = {}) {
    const res = await apiClient.get('/accounts', { params })
    return res.data
  },

  async getMyDetails() {
    const res = await apiClient.get('/accounts/my-details')
    return res.data
  },

  async transfer(payload) {
    const res = await apiClient.post('/accounts/transfer', payload)
    return res.data
  },

  async updateLimits(accountId, payload) {
    const res = await apiClient.put(`/accounts/${accountId}/`, payload)
    return res.data
  },
}
