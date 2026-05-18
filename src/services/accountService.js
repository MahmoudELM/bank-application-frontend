import apiClient from '@/services/api';

export const accountService = {
  getMyDetails() {
    return apiClient.get('/accounts/my-details').then((res) => res.data);
  },
  deposit(accountId, amount) {
    return apiClient.post(`/accounts/${accountId}/deposit`, { amount }).then((res) => res.data);
  },
  withdraw(accountId, amount) {
    return apiClient.post(`/accounts/${accountId}/withdraw`, { amount }).then((res) => res.data);
  }
};

