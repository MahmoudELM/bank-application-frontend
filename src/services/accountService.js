import apiClient from '@/services/api'

export const accountService = {
  async getCustomerAccounts(params = {}) {
    const res = await apiClient.get('/accounts', { params })
    return res.data
  },

  async closeAccount(accountId) {
    await apiClient.patch(`/accounts/${accountId}/close`)
  },

  async getMyDetails() {
    const res = await apiClient.get('/accounts/my-details')
    return res.data
  },

  async updateLimits(accountId, payload) {
    const res = await apiClient.put(`/accounts/${accountId}/`, payload)
    return res.data
  },
}
