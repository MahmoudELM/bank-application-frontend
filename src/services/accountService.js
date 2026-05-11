import apiClient from '@/services/api';

export const accountService = {
  getMyDetails() {
    const token = localStorage.getItem('auth_token');
    return fetch('http://localhost:8082/accounts/my-details', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`, 
        'Content-Type': 'application/json'
      }
    }).then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      return res.json();
    });
  },
};

