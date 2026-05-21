<template>
  <TransferForm mode="employee-transfer" :user="authStore.user" />
</template>

<script setup>
import TransferForm from '@/components/organisms/TransferForm.vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>
