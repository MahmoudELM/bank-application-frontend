import apiClient from '@/services/api'

export const transactionService = {
  async transfer(payload) {
    const res = await apiClient.post('/transactions/transfer', payload)
    return res.data
  },

  async deposit(accountId, amount) {
    const res = await apiClient.post(`/transactions/${accountId}/deposit`, { amount })
    return res.data
  },

  async withdraw(accountId, amount) {
    const res = await apiClient.post(`/transactions/${accountId}/withdraw`, { amount })
    return res.data
  },

  // Get current customer's own transactions with optional filters and pagination
  async getMyTransactions(params = {}) {
    const res = await apiClient.get('/transactions/my', { params })
    return res.data
  },

  // Get all transactions (employee only) with optional filters and pagination
  async getAllTransactions(params = {}) {
    const res = await apiClient.get('/transactions', { params })
    return res.data
  },

  // Get transactions for a specific user (employee only)
  async getTransactionsForUser(userId, params = {}) {
    const res = await apiClient.get(`/transactions/users/${userId}`, { params })
    return res.data
  },
}
