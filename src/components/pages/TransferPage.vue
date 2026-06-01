<template>
  <div v-if="isLoading" class="p-6 text-center">Loading accounts...</div>

  <div v-else-if="isError" class="p-6 text-red-500">Failed to load accounts.</div>

  <TransferForm
    v-else
    mode="customer-transfer"
    :user="authStore.user"
    :fromAccount="selectedAccount"
    :checkingAccounts="checkingAccounts"
  />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAccounts } from '@/composables/useAccounts'
import TransferForm from '@/components/organisms/TransferForm.vue'

const route = useRoute()
const authStore = useAuthStore()
const { getAccountById, checkingAccounts, isLoading, isError } = useAccounts()

const selectedAccount = computed(() => {
  if (!route.params.fromAccountId) return null
  return getAccountById(route.params.fromAccountId)
})
</script>
