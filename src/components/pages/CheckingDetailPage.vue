<template>
  <div class="p-6 max-w-3xl">
    <div class="mb-8">
      <p class="text-2xl text-gray-600">Current Account</p>
    </div>

    <div v-if="account">
      <AccountCardMini :user="authStore.user" :account="account" />

      <ActionIconButton label="Transfer" :icon="BadgeEuro" @click="goToTransfer" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAccounts } from '@/composables/useAccounts'
import AccountCardMini from '@/components/molecules/AccountCardMini.vue'
import { BadgeEuro } from 'lucide-vue-next'
import ActionIconButton from '@/components/atoms/ActionIconButton.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const { getAccountById } = useAccounts()

const account = computed(() => getAccountById(route.params.id))

function goToTransfer() {
  router.push({
    name: 'Transfer',
    params: { fromAccountId: route.params.id },
  })
}
</script>
