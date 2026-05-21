<template>
  <TransferForm
    v-if="selectedSavings"
    mode="withdraw"
    :user="authStore.user"
    :fromAccount="selectedSavings"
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
const { getAccountById, checkingAccounts } = useAccounts()

const selectedSavings = computed(() => getAccountById(route.params.id))
</script>
