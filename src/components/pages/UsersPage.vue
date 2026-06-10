<template>
  <div class="p-6 max-w-6xl">
    <div class="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
      <div>
        <p class="text-2xl text-gray-700">Customers</p>
        <p class="text-sm text-gray-500">
          Review approved and pending customer profiles.
        </p>
      </div>
      <p v-if="!loading && !error" class="text-sm text-gray-500">
        {{ filteredUsers.length }} {{ activeTab === 'approved' ? 'approved' : 'pending' }} customer{{ filteredUsers.length === 1 ? '' : 's' }}
      </p>
    </div>

    <UsersTabs :active-tab="activeTab" @change="handleTabChange" />

    <div v-if="loading" class="flex items-center justify-center py-12 text-gray-500">
      Loading customers...
    </div>

    <div v-else-if="error" class="rounded-md border border-red-200 bg-red-50 p-4 text-red-600">
      {{ error }}
    </div>

    <div
      v-else-if="filteredUsers.length === 0"
      class="rounded-xl bg-white p-10 text-center text-gray-400 shadow"
    >
      {{ emptyStateMessage }}
    </div>

    <div v-else class="overflow-hidden rounded-xl bg-white shadow">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-gray-100 text-left text-gray-600">
            <tr>
              <th class="px-4 py-3">Name</th>
              <th class="px-4 py-3">Email</th>
              <th class="px-4 py-3">Role</th>
              <th class="px-4 py-3">Approval</th>
              <th class="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in filteredUsers" :key="user.id" class="border-t border-gray-100 hover:bg-gray-50">
              <td class="px-4 py-3 font-medium text-gray-700">
                {{ formatName(user) }}
              </td>
              <td class="px-4 py-3 text-gray-600">{{ user.email }}</td>
              <td class="px-4 py-3 text-gray-600">{{ formatRole(user.role) }}</td>
              <td class="px-4 py-3">
                <span
                  class="inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide"
                  :class="
                    user.approved
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-amber-100 text-amber-700'
                  "
                >
                  {{ user.approved ? 'Approved' : 'Pending approval' }}
                </span>
              </td>
              <td class="px-4 py-3 text-right">
                <BaseButton v-if="!user.approved" @click="goToApproveUser(user)" primary>
                  Approve
                </BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import UsersTabs from '@/components/molecules/UsersTabs.vue'
import { useRouter } from 'vue-router'
import { usersService } from '@/services/usersService'
import BaseButton from '../atoms/BaseButton.vue'

const router = useRouter()
const users = ref([])
const loading = ref(true)
const error = ref('')
const activeTab = ref('not-approved')

const filteredUsers = computed(() =>
  users.value.filter((user) =>
    activeTab.value === 'approved' ? user.approved : !user.approved,
  ),
)

const emptyStateMessage = computed(() =>
  activeTab.value === 'approved'
    ? 'No approved customers found.'
    : 'No customers pending approval.'
)

const fetchUsers = async () => {
  loading.value = true
  error.value = ''

  try {
    const response = await usersService.getAll()
    users.value = response
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load customers.'
  } finally {
    loading.value = false
  }
}

const handleTabChange = async (tab) => {
  if (tab === activeTab.value) {
    return
  }

  activeTab.value = tab
}

const goToApproveUser = (user) => {
  router.push({ name: 'ApproveUserLimits', params: { userId: user.id } })
}

const formatName = (user) => {
  return [user.firstName, user.lastName].filter(Boolean).join(' ')
}

const formatRole = (role) => {
  if (!role) {
    return '-'
  }

  return role
    .replace('ROLE_', '')
    .toLowerCase()
    .replace(/^./, (char) => char.toUpperCase())
}

onMounted(() => {
  fetchUsers()
})
</script>
