<template>
  <p v-if="error" class="text-red-500 mt-2">
    {{ error }}
  </p>
  <form @submit.prevent="submit" class="p-6 sm:border sm:rounded-xl">
    <h2 class="text-2xl font-bold mb-5 text-orange-500">Log in to My INHO</h2>

    <FormField id="email" label="Email" v-model="email" type="email" :error="errors.email" />

    <FormField
      id="password"
      label="Password"
      v-model="password"
      type="password"
      :error="errors.password"
    />

    <BaseButton class="bg-orange-500 hover:bg-orange-600 text-white font-bold mt-2">
      <LoadingSpinner v-if="loading" />
      <span v-else>Log in</span>
    </BaseButton>
  </form>

  <p class="text-sm text-center mt-4 text-gray-600">
    Don't have an account?
    <router-link to="/register" class="text-blue-600 hover:underline font-medium">
      Create one
    </router-link>
  </p>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../../services/authService.js'
import { setAuthToken } from '../../services/api.js'
import FormField from '../molecules/FormField.vue'
import BaseButton from '../atoms/BaseButton.vue'
import LoadingSpinner from '../atoms/LoadingSpinner.vue'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const errors = ref({
  email: '',
  password: '',
})

function validate() {
  errors.value.email = ''
  errors.value.password = ''

  if (!email.value) {
    errors.value.email = 'Email is required'
  }

  if (!password.value) {
    errors.value.password = 'Password is required'
  }

  return !errors.value.email && !errors.value.password
}

async function submit() {
  if (!validate()) return

  loading.value = true
  error.value = ''

  try {
    const res = await login({
      email: email.value,
      password: password.value,
    })

    setAuthToken(res.token)

    router.push('/home')
  } catch (err) {
    error.value = err.response?.data?.message || err.message || 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>
