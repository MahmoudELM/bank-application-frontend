<template>
  <header class="h-16 bg-white shadow flex items-center justify-between px-4 md:px-6">
    <!-- Left -->
    <div class="text-2xl font-bold text-orange-500">INHO</div>
    <!-- Right -->
    <div class="flex items-center gap-8">
      <!-- User -->
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center">
          U
        </div>
        <span class="text-sm">{{ user?.firstName }}</span>
      </div>

      <BaseButton @click="handleLogout" primary> Log out </BaseButton>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { setAuthToken } from '../../services/api.js'
import BaseButton from '../atoms/BaseButton.vue'
import { me } from '../../services/authService.js'

const router = useRouter()
const user = ref(null)

const handleLogout = () => {
  //   localStorage.removeItem('auth_token')
  setAuthToken(null)
  router.push('/login')
}

onMounted(async () => {
  try {
    const res = await me()
    user.value = res
  } catch (err) {
    console.error('Failed to fetch user:', err)
  }
})
</script>
