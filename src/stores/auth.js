import { defineStore } from 'pinia'
import { ref } from 'vue'
import router from '@/router'
import authService from '@/services/authService.js'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('auth_token'))
  const user = ref(null)

  function setToken(newToken) {
    token.value = newToken

    if (newToken) {
      localStorage.setItem('auth_token', newToken)
    } else {
      localStorage.removeItem('auth_token')
    }
  }

  function setUser(newUser) {
    user.value = newUser
  }

  async function getUser() {
    try {
      const userData = await authService.me()
      setUser(userData)
      return userData
    } catch (error) {
      console.error('Failed to fetch user data')
      logout()
      return null
    }
  }

  async function login(credentials, redirectOnSuccess = null) {
    const res = await authService.login(credentials)

    setToken(res.token)

    const me = await getUser()

    if (!me) return

    if (redirectOnSuccess) {
      router.push(redirectOnSuccess)
    } else if (me.role === 'CUSTOMER' && !me.approved) {
      router.push('/welcome')
    } else {
      router.push('/home')
    }
  }

  function logout() {
    setToken(null)
    setUser(null)

    // prevent redirect loop
    if (router.currentRoute.value.path !== '/login') {
      router.push('/login')
    }
  }

  return {
    token,
    user,
    setToken,
    setUser,
    getUser,
    login,
    logout,
  }
})
