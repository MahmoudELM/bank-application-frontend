import { defineStore } from 'pinia'
import { ref } from 'vue'
import router from '@/router'
import authService from '@/services/authService.js'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('auth_token'))
  const user = ref(null)
  const initialized = ref(false)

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

  async function getUser(force = false) {
    if (!force && user.value) {
      return user.value
    }

    try {
      const userData = await authService.me()
      setUser(userData)
      initialized.value = true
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

    if (me.role === 'ROLE_EMPLOYEE') {
      router.replace({ name: 'Users' })
    } else if (me.role === 'ROLE_CUSTOMER' && !me.approved) {
      router.replace({ name: 'Welcome' })
    } else if (me.role === 'ROLE_CUSTOMER' && redirectOnSuccess) {
      router.replace({ name: 'Atm' })
    } else {
      router.replace({ name: 'Overview' })
    }
  }

  function logout() {
    setToken(null)
    setUser(null)
    initialized.value = false

    // prevent redirect loop
    if (router.currentRoute.value.path !== '/login') {
      router.replace('/login')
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
    initialized,
  }
})
