<template>
  <p v-if="error" class="text-red-500 mt-2">
    {{ error }}
  </p>
  <form @submit.prevent="submit" class="p-6 sm:border sm:rounded-xl">
    <h2 class="text-2xl font-bold mb-5 text-orange-500">Register</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField
        id="firstName"
        label="First Name"
        v-model="formData.firstName"
        :error="errors.firstName"
      />
      <FormField
        id="lastName"
        label="Last Name"
        v-model="formData.lastName"
        :error="errors.lastName"
      />
    </div>

    <FormField
      id="email"
      label="Email"
      v-model="formData.email"
      type="email"
      :error="errors.email"
    />
    <FormField
      id="password"
      label="Password"
      v-model="formData.password"
      type="password"
      :error="errors.password"
    />
    <FormField id="bsn" label="BSN" v-model="formData.bsn" :error="errors.bsn" />
    <FormField
      id="phoneNumber"
      label="Phone Number"
      v-model="formData.phoneNumber"
      :error="errors.phoneNumber"
    />

    <BaseButton class="bg-orange-500 hover:bg-orange-600 text-white font-bold mt-2">
      <LoadingSpinner v-if="loading" />
      <span v-else>Register</span>
    </BaseButton>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '../../services/authService.js'
import FormField from '../molecules/FormField.vue'
import BaseButton from '../atoms/BaseButton.vue'
import LoadingSpinner from '../atoms/LoadingSpinner.vue'

const router = useRouter()
const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  bsn: '',
  phoneNumber: '',
})
const loading = ref(false)
const error = ref('')
const errors = ref({})

function validate() {
  errors.value = {}

  if (!formData.value.firstName) {
    errors.value.firstName = 'First name is required'
  }

  if (!formData.value.lastName) {
    errors.value.lastName = 'Last name is required'
  }

  if (!formData.value.email) {
    errors.value.email = 'Email is required'
  } else if (!/\S+@\S+\.\S+/.test(formData.value.email)) {
    errors.value.email = 'Email is invalid'
  }

  if (!formData.value.password) {
    errors.value.password = 'Password is required'
  } else if (formData.value.password.length < 8) {
    errors.value.password = 'Password must be at least 8 characters'
  } else if (
    !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}/.test(
      formData.value.password,
    )
  ) {
    errors.value.password =
      'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character'
  }

  if (!formData.value.bsn) {
    errors.value.bsn = 'BSN is required'
  } else if (!validateBSN(formData.value.bsn)) {
    errors.value.bsn = 'Invalid BSN'
  }

  if (!formData.value.phoneNumber) {
    errors.value.phoneNumber = 'Phone number is required'
  } else if (!/^\d{10}$/.test(formData.value.phoneNumber)) {
    errors.value.phoneNumber = 'Invalid phone number'
  }

  //   return Object.keys(errors.value).length === 0
  return Object.values(errors.value).every((e) => !e)
}

// elfproef for bsn
function validateBSN(bsn) {
  if (!/^\d{9}$/.test(bsn)) return false

  let sum = 0
  for (let i = 0; i < 8; i++) {
    sum += Number(bsn[i]) * (9 - i)
  }
  sum -= Number(bsn[8])

  return sum % 11 === 0
}

async function submit() {
  if (!validate()) return

  loading.value = true
  error.value = ''

  try {
    await register(formData.value)
    router.push('/login')
  } catch (err) {
    const response = err.response?.data
    if (response && typeof response === 'object' && !response.message) {
      errors.value = { ...response }
      return
    }
    error.value = response?.message || err.message || 'Registration failed'
  } finally {
    loading.value = false
  }
}
</script>
