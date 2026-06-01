<template>
  <WelcomeTemplate>
    <WelcomeScreen :name="authStore.user?.firstName" />
  </WelcomeTemplate>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ref, onMounted, onUnmounted } from 'vue'
import WelcomeTemplate from '../templates/WelcomeTemplate.vue'
import WelcomeScreen from '../organisms/WelcomeScreen.vue'

const authStore = useAuthStore()
const router = useRouter()

let interval = ref(null)

onMounted(async () => {
  interval.value = setInterval(async () => {
    await authStore.getUser(true) // force refresh user data

    if (authStore.user?.approved) {
      router.replace({ name: 'Overview' })
      clearInterval(interval.value)
      interval.value = null
    }
  }, 30000)
})

onUnmounted(() => {
  if (interval.value) {
    clearInterval(interval.value)
    interval.value = null
  }
})
</script>
