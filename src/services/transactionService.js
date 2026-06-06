import apiClient from '@/services/api'

export const transactionService = {
  async deposit(accountId, amount) {
    const res = await apiClient.post(`/transactions/${accountId}/deposit`, { amount })
    return res.data
  },
  
  async withdraw(accountId, amount) {
    const res = await apiClient.post(`/transactions/${accountId}/withdraw`, { amount })
    return res.data
  },

  // Get current customer's own transactions with optional filters and pagination
  getMyTransactions(params = {}) {
    return apiClient.get('/transactions/my', { params }).then((res) => res.data);
  },

  // Get all transactions (employee only) with optional filters and pagination
  getAllTransactions(params = {}) {
    return apiClient.get('/transactions', { params }).then((res) => res.data);
  },

  // Get transactions for a specific user (employee only)
  getTransactionsForUser(userId, params = {}) {
    return apiClient.get(`/transactions/users/${userId}`, { params }).then((res) => res.data);
  },
};
