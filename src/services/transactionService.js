import apiClient from '@/services/api';

export const transactionService = {
  deposit(accountId, amount) {
    return apiClient.post(`/transactions/${accountId}/deposit`, { amount }).then((res) => res.data);
  },
  withdraw(accountId, amount) {
    return apiClient.post(`/transactions/${accountId}/withdraw`, { amount }).then((res) => res.data);
  }
};
