<template>
  <div class="p-6 max-w-5xl">
    <div class="mb-6">
      <p class="text-2xl text-gray-600">Transaction History</p>
    </div>

    <div class="bg-white rounded-xl shadow p-4 mb-6 grid grid-cols-2 gap-4">
      <div>
        <label class="text-sm text-gray-500">Start Date</label>
        <input
          v-model="filters.startDate"
          type="datetime-local"
          class="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>
      <div>
        <label class="text-sm text-gray-500">End Date</label>
        <input
          v-model="filters.endDate"
          type="datetime-local"
          class="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>
      <div>
        <label class="text-sm text-gray-500">Min Amount (€)</label>
        <input
          v-model="filters.minAmount"
          type="number"
          placeholder="0.00"
          class="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>
      <div>
        <label class="text-sm text-gray-500">Max Amount (€)</label>
        <input
          v-model="filters.maxAmount"
          type="number"
          placeholder="0.00"
          class="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>
      <div>
        <label class="text-sm text-gray-500">From IBAN</label>
        <input
          v-model="filters.fromIban"
          type="text"
          placeholder="NL00INHO..."
          class="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>
      <div>
        <label class="text-sm text-gray-500">To IBAN</label>
        <input
          v-model="filters.toIban"
          type="text"
          placeholder="NL00INHO..."
          class="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>

      <div class="col-span-2 flex gap-3 justify-end mt-2">
        <button
          @click="resetFilters"
          class="px-4 py-2 text-sm rounded border border-gray-300 text-gray-600 hover:bg-gray-100"
        >
          Reset
        </button>
        <button
          @click="fetchTransactions"
          class="px-4 py-2 text-sm rounded bg-blue-600 text-white hover:bg-blue-700"
        >
          Apply Filters
        </button>
      </div>
    </div>

    <div v-if="loading" class="text-center text-gray-500 py-10">Loading transactions...</div>
    <div v-else-if="error" class="text-red-500 text-center py-10">{{ error }}</div>
    <div v-else-if="transactions.length === 0" class="text-center text-gray-400 py-10">
      No transactions found.
    </div>

    <div v-else class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-100 text-gray-600 text-left">
          <tr>
            <th class="px-4 py-3">Date</th>
            <th class="px-4 py-3">From IBAN</th>
            <th class="px-4 py-3">To IBAN</th>
            <th class="px-4 py-3">Amount</th>
            <th class="px-4 py-3">Initiated By</th>
            <th class="px-4 py-3">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="tx in transactions"
            :key="tx.id"
            class="border-t border-gray-100 hover:bg-gray-50"
          >
            <td class="px-4 py-3">{{ formatDate(tx.timestamp) }}</td>
            <td class="px-4 py-3">{{ tx.fromIban ?? '-' }}</td>
            <td class="px-4 py-3">{{ tx.toIban ?? '-' }}</td>
            <td class="px-4 py-3 font-medium">€{{ tx.amount }}</td>
            <td class="px-4 py-3">{{ tx.firstName }} {{ tx.lastName }}</td>
            <td class="px-4 py-3 text-gray-500">{{ tx.description ?? '-' }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- pagination -->
    <div v-if="totalPages > 1" class="flex justify-center items-center gap-4 mt-6">
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 0"
        class="px-4 py-2 text-sm rounded border disabled:opacity-40 hover:bg-gray-100"
      >
        Previous
      </button>
      <span class="text-sm text-gray-600">Page {{ currentPage + 1 }} of {{ totalPages }}</span>
      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage >= totalPages - 1"
        class="px-4 py-2 text-sm rounded border disabled:opacity-40 hover:bg-gray-100"
      >
        Next
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { transactionService } from '@/services/transactionService'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const transactions = ref([])
const loading = ref(false)
const error = ref('')
const currentPage = ref(0)
const totalPages = ref(0)
const pageSize = 10

const filters = ref({
  startDate: '',
  endDate: '',
  minAmount: '',
  maxAmount: '',
  fromIban: '',
  toIban: '',
})

async function fetchTransactions() {
  loading.value = true
  error.value = ''

  try {
    const params = {
      page: currentPage.value,
      size: pageSize,
      sort: 'timestamp,desc',
    }

    // skip empty filters
    if (filters.value.startDate) params.startDate = filters.value.startDate
    if (filters.value.endDate) params.endDate = filters.value.endDate
    if (filters.value.minAmount) params.minAmount = filters.value.minAmount
    if (filters.value.maxAmount) params.maxAmount = filters.value.maxAmount
    if (filters.value.fromIban) params.fromIban = filters.value.fromIban
    if (filters.value.toIban) params.toIban = filters.value.toIban

    const isEmployee = authStore.user?.role === 'ROLE_EMPLOYEE'
    const response = isEmployee
      ? await transactionService.getAllTransactions(params)
      : await transactionService.getMyTransactions(params)

    transactions.value = response.content
    totalPages.value = response.totalPages
  } catch (err) {
  error.value = err.response?.data?.message || 'Failed to load transactions.'
  } finally {
    loading.value = false
  }
}

function goToPage(page) {
  currentPage.value = page
  fetchTransactions()
}

function resetFilters() {
  filters.value = {
    startDate: '',
    endDate: '',
    minAmount: '',
    maxAmount: '',
    fromIban: '',
    toIban: '',
  }
  currentPage.value = 0
  fetchTransactions()
}

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString('nl-NL')
}

onMounted(() => {
  fetchTransactions()
})
</script>