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
        <span class="text-sm">{{ authStore.user?.firstName }}</span>
      </div>

      <div class="flex gap-2">
        <BaseButton @click="goToAtm" class="text-gray-700 bg-gray-100 hover:bg-gray-200">
          ATM Mode
        </BaseButton>
        <BaseButton @click="handleLogout" primary> Log out </BaseButton>
      </div>
    </div>
  </header>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import BaseButton from '../atoms/BaseButton.vue'

const authStore = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  authStore.logout()
}

const goToAtm = () => {
  router.push('/atm-login')
}

onMounted(async () => {
  await authStore.getUser()
})
</script>
