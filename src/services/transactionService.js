import apiClient from '@/services/api';

export const transactionService = {
  deposit(accountId, amount) {
    return apiClient.post(`/transactions/${accountId}/deposit`, { amount }).then((res) => res.data);
  },

  withdraw(accountId, amount) {
    return apiClient.post(`/transactions/${accountId}/withdraw`, { amount }).then((res) => res.data);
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