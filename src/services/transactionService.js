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
}
