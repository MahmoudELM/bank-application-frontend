<template>
  <div class="p-6 max-w-6xl">
    <div class="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
      <div>
        <p class="text-2xl text-gray-700">Customers Without Accounts</p>
        <p class="text-sm text-gray-500">
          Review customer profiles that have not yet been assigned any bank accounts.
        </p>
      </div>
      <p v-if="!loading && !error" class="text-sm text-gray-500">
        {{ users.length }} customer{{ users.length === 1 ? '' : 's' }} without accounts
      </p>
    </div>

    <div v-if="loading" class="flex items-center justify-center py-12 text-gray-500">
      Loading customers without accounts...
    </div>

    <div v-else-if="error" class="rounded-md border border-red-200 bg-red-50 p-4 text-red-600">
      {{ error }}
    </div>

    <div
      v-else-if="users.length === 0"
      class="rounded-xl bg-white p-10 text-center text-gray-400 shadow"
    >
      All customers currently have accounts.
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
            <tr
              v-for="user in users"
              :key="user.id"
              class="border-t border-gray-100 hover:bg-gray-50"
            >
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
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usersService } from '@/services/usersService'
import BaseButton from '../atoms/BaseButton.vue'

const router = useRouter()
const users = ref([])
const loading = ref(true)
const error = ref('')

const fetchUsersWithoutAccounts = async () => {
  loading.value = true
  error.value = ''

  try {
    const response = await usersService.getCustomersWithoutAccounts()
    users.value = response
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load customers without accounts.'
  } finally {
    loading.value = false
  }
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
  fetchUsersWithoutAccounts()
})
</script>
