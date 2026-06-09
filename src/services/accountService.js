import apiClient from '@/services/api'

export const accountService = {
  async getMyDetails() {
    const res = await apiClient.get('/accounts/me')
    return res.data
  },

  async updateLimits(accountId, payload) {
    const res = await apiClient.put(`/accounts/${accountId}/`, payload)
    return res.data
  },
}
