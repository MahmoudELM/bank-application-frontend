<template>
  <div class="p-6 max-w-3xl">
    <div class="mb-8">
      <p class="text-2xl text-gray-600">Savings Account</p>
    </div>
    <div v-if="account">
      <AccountCardMini :user="authStore.user" :account="account" />

      <div class="flex gap-10 mt-8">
        <ActionIconButton label="Deposit" :icon="ArrowDownToLine" @click="goToDeposit" />
        <ActionIconButton label="Withdrawal" :icon="ArrowUpFromLine" @click="goToWithdraw" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAccounts } from '@/composables/useAccounts'
import AccountCardMini from '@/components/molecules/AccountCardMini.vue'
import { ArrowDownToLine, ArrowUpFromLine } from 'lucide-vue-next'
import ActionIconButton from '@/components/atoms/ActionIconButton.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const { getAccountById } = useAccounts()

const account = computed(() => getAccountById(route.params.id))

function goToDeposit() {
  router.push({ name: 'Deposit', params: { id: route.params.id } })
}

function goToWithdraw() {
  router.push({ name: 'Withdraw', params: { id: route.params.id } })
}
</script>
