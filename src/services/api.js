import axios from 'axios'
import config from '../config.js'
import { useAuthStore } from '@/stores/auth.js'

const authStore = useAuthStore()

const apiClient = axios.create({
  baseURL: config.apiDomain,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add token to all requests
apiClient.interceptors.request.use(
  (config) => {
    if (authStore.token) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }

    return config
  },
  (error) => Promise.reject(error),
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // If token expired or unauthorized
    if (error.response?.status === 401) {
      authStore.logout()
    }

    return Promise.reject(error)
  },
)

/**
 * Set the authentication token
 * This will be automatically added to all subsequent requests
 * @param {string} token - The authentication token
 */
export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('auth_token', token)
  } else {
    localStorage.removeItem('auth_token')
  }
}

/**
 * Get the current authentication token
 * @returns {string|null} The authentication token or null
 */
export function getAuthToken() {
  return localStorage.getItem('auth_token')
}

export default apiClient
