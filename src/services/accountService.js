import apiClient from '@/services/api';

export const accountService = {
  getMyDetails() {
    return apiClient.get('/accounts/my-details').then((res) => res.data);
  },
};

