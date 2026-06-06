<template>
  <div class="p-6 w-full">
    <!-- Header Section -->
    <div class="mb-8">
      <p class="text-2xl text-gray-600">Overview</p>
    </div>

    <ActionIconButton label="Transfer" :icon="BadgeEuro" @click="goToTransfer" class="mb-4" />

    <!-- Loading State -->
    <div v-if="isLoading" class="flex justify-center items-center py-12">
      <LoadingSpinner class="w-8 h-8 text-orange-500" />
      <span class="ml-3 text-gray-500">Loading your account details...</span>
    </div>

    <!-- Error State -->
    <div v-else-if="isError" class="bg-red-50 text-red-600 p-4 rounded-md border border-red-200">
      {{ error?.message || 'An error occurred while fetching your accounts.' }}
    </div>

    <!-- Content State -->
    <div v-else>
      <!-- Total Balance Card -->

      <!-- Accounts List -->
      <div class="space-y-6">
        <AccountListCard
          title="Current accounts"
          :accounts="checkingAccounts"
          :user="authStore.user"
          @select="goToCheckingDetail"
        />
        <AccountListCard
          v-if="savingsAccounts.length > 0"
          title="Savings accounts"
          iconType="savings"
          :accounts="savingsAccounts"
          :user="authStore.user"
          @select="goToSavingsDetail"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAccounts } from '@/composables/useAccounts'
import LoadingSpinner from '@/components/atoms/LoadingSpinner.vue'
import AccountListCard from '@/components/organisms/AccountListCard.vue'
import { BadgeEuro } from '@lucide/vue'
import ActionIconButton from '@/components/atoms/ActionIconButton.vue'

const authStore = useAuthStore()
const router = useRouter()

const { checkingAccounts, savingsAccounts, isLoading, isError, error } = useAccounts()

function goToTransfer() {
  router.push({ name: 'Transfer' })
}

function goToCheckingDetail(account) {
  router.push({ name: 'CheckingDetail', params: { id: account.id } })
}

function goToSavingsDetail(account) {
  router.push({ name: 'SavingsDetail', params: { id: account.id } })
}
</script>
