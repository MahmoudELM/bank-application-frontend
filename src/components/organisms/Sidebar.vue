<template>
  <aside class="w-64 bg-gray-200 h-full flex flex-col">
    <!-- Nav -->
    <nav class="flex-1 p-4 space-y-2">
      <NavItem
        v-if="authStore.user && authStore.user.role === 'ROLE_CUSTOMER'"
        label="Overview"
        :to="{ name: 'Overview' }"
      />
      <NavItem
        v-if="authStore.user && authStore.user.role === 'ROLE_EMPLOYEE'"
        label="Users"
        :to="{ name: 'Users' }"
      />
      <NavItem
        v-if="authStore.user && authStore.user.role === 'ROLE_EMPLOYEE'"
        label="Accounts"
        :to="{ name: 'Accounts' }"
      />
      <NavItem label="Transactions" to="/home/transactions" />
      <NavItem
        v-if="authStore.user && authStore.user.role === 'ROLE_EMPLOYEE'"
        label="Transfer"
        :to="{ name: 'EmployeeTransfer' }"
      />
    </nav>
  </aside>
</template>

<script setup>
import NavItem from '../molecules/NavItem.vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>
