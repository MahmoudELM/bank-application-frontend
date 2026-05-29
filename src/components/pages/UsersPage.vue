<template>
  <div class="p-4">
    <h1 class="text-xl font-bold mb-4">Users</h1>

    <!-- Molecule -->
    <UsersTabs :activeTab="activeTab" @change="changeTab" />

    <!-- Organism -->
    <UsersTable :users="users" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import UsersTabs from '@/components/molecules/UsersTabs.vue'
import UsersTable from '@/components/organisms/UsersTable.vue'
import { usersService } from '@/services/usersService'

const users = ref([])
const activeTab = ref('approved')

const fetchUsers = async (status) => {
  const response = await usersService.getAll(status)
  users.value = response
}

const changeTab = (tab) => {
  activeTab.value = tab
  fetchUsers(tab)
}

// onMounted(() => {
//   fetchUsers(activeTab.value)
// })
</script>
