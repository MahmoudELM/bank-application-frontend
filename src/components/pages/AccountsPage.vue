<template>
  <div class="p-6 max-w-6xl">
    <div class="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
      <div>
        <p class="text-2xl text-gray-600">Customer Accounts</p>
        <p class="text-sm text-gray-500">
          Browse all customer accounts in a paginated overview and close accounts when needed.
        </p>
      </div>
      <p v-if="!loading && !error" class="text-sm text-gray-500">
        {{ totalElements }} total account{{ totalElements === 1 ? '' : 's' }}
      </p>
    </div>

    <div
      v-if="actionMessage"
      class="mb-4 rounded-md border px-4 py-3 text-sm"
      :class="
        actionMessageType === 'success'
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
          : 'border-red-200 bg-red-50 text-red-600'
      "
    >
      {{ actionMessage }}
    </div>

    <div v-if="loading" class="flex justify-center items-center py-12">
      <LoadingSpinner class="w-8 h-8 text-orange-500" />
      <span class="ml-3 text-gray-500">Loading customer accounts...</span>
    </div>

    <div v-else-if="error" class="bg-red-50 text-red-600 p-4 rounded-md border border-red-200">
      {{ error }}
    </div>

    <div
      v-else-if="accounts.length === 0"
      class="bg-white rounded-xl shadow p-10 text-center text-gray-400"
    >
      No customer accounts found.
    </div>

    <div v-else class="bg-white rounded-xl shadow overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-gray-100 text-gray-600 text-left">
            <tr>
              <th class="px-4 py-3">Account ID</th>
              <th class="px-4 py-3">Type</th>
              <th class="px-4 py-3">IBAN</th>
              <th class="px-4 py-3">Balance</th>
              <th class="px-4 py-3">Absolute Limit</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="account in accounts"
              :key="account.id"
              class="border-t border-gray-100"
              :class="isClosed(account.id) ? 'bg-gray-50 text-gray-400' : 'hover:bg-gray-50'"
            >
              <td class="px-4 py-3 font-medium text-gray-700">#{{ account.id }}</td>
              <td class="px-4 py-3">{{ formatAccountType(account.accountType) }}</td>
              <td class="px-4 py-3 font-mono text-xs sm:text-sm">{{ formatIban(account.iban) }}</td>
              <td class="px-4 py-3 font-medium">{{ formatMoney(account.balance) }}</td>
              <td class="px-4 py-3">{{ formatMoney(account.absoluteLimit) }}</td>
              <td class="px-4 py-3 text-right">
                <span
                  v-if="isClosed(account.id)"
                  class="inline-flex items-center rounded-full bg-gray-200 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-600"
                >
                  Closed
                </span>
                <button
                  v-else
                  type="button"
                  class="rounded-md border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  :disabled="closingAccountId === account.id"
                  @click="promptClose(account)"
                >
                  {{ closingAccountId === account.id ? 'Closing...' : 'Close account' }}
                </button>
                <BaseButton
                  v-if="!isClosed(account.id)"
                  @click="goToChangeLimits(account)"
                  class="ml-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold"
                >
                  Change limits
                </BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="totalPages > 1" class="flex justify-center items-center gap-4 mt-6">
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 0 || loading"
        class="px-4 py-2 text-sm rounded border disabled:opacity-40 hover:bg-gray-100"
      >
        Previous
      </button>
      <span class="text-sm text-gray-600">Page {{ currentPage + 1 }} of {{ totalPages }}</span>
      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage >= totalPages - 1 || loading"
        class="px-4 py-2 text-sm rounded border disabled:opacity-40 hover:bg-gray-100"
      >
        Next
      </button>
    </div>

    <div
      v-if="accountPendingClose"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 px-4"
    >
      <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <p class="text-lg font-semibold text-slate-900">Close customer account?</p>
        <p class="mt-2 text-sm leading-6 text-slate-600">
          This will close account #{{ accountPendingClose.id }} ({{
            formatIban(accountPendingClose.iban)
          }}) and prevent further transactions.
        </p>
        <div class="mt-6 flex justify-end gap-3">
          <button
            type="button"
            class="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            :disabled="closingAccountId === accountPendingClose.id"
            @click="cancelClose"
          >
            Cancel
          </button>
          <button
            type="button"
            class="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            :disabled="closingAccountId === accountPendingClose.id"
            @click="confirmClose"
          >
            {{ closingAccountId === accountPendingClose.id ? 'Closing...' : 'Confirm close' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import LoadingSpinner from '@/components/atoms/LoadingSpinner.vue'
import { accountService } from '@/services/accountService'
import BaseButton from '../atoms/BaseButton.vue'

const router = useRouter()
const accounts = ref([])
const loading = ref(true)
const error = ref('')
const currentPage = ref(0)
const totalPages = ref(0)
const totalElements = ref(0)
const pageSize = 10
const closingAccountId = ref(null)
const closedAccountIds = ref([])
const accountPendingClose = ref(null)
const actionMessage = ref('')
const actionMessageType = ref('success')

async function fetchAccounts(page = currentPage.value) {
  loading.value = true
  error.value = ''

  try {
    const response = await accountService.getCustomerAccounts({
      page,
      size: pageSize,
    })

    accounts.value = response.content ?? []
    currentPage.value = response.number ?? page
    totalPages.value = response.totalPages ?? 0
    totalElements.value = response.totalElements ?? 0
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load customer accounts.'
  } finally {
    loading.value = false
  }
}

function goToPage(page) {
  if (page < 0 || page >= totalPages.value || page === currentPage.value) {
    return
  }

  fetchAccounts(page)
}

function isClosed(accountId) {
  return closedAccountIds.value.includes(accountId)
}

function promptClose(account) {
  actionMessage.value = ''
  accountPendingClose.value = account
}

function cancelClose() {
  if (closingAccountId.value !== null) {
    return
  }

  accountPendingClose.value = null
}

async function confirmClose() {
  if (!accountPendingClose.value) {
    return
  }

  const account = accountPendingClose.value
  closingAccountId.value = account.id
  actionMessage.value = ''

  try {
    await accountService.closeAccount(account.id)

    if (!closedAccountIds.value.includes(account.id)) {
      closedAccountIds.value = [...closedAccountIds.value, account.id]
    }

    await fetchAccounts(currentPage.value)

    actionMessageType.value = 'success'
    actionMessage.value = `Account #${account.id} was closed successfully.`
    accountPendingClose.value = null
  } catch (err) {
    actionMessageType.value = 'error'
    actionMessage.value = err.response?.data?.message || `Failed to close account #${account.id}.`
    accountPendingClose.value = null
  }
  closingAccountId.value = null
}

function goToChangeLimits(account) {
  router.push({ name: 'ChangeAccountLimits', params: { accountId: account.id } })
}

function formatAccountType(accountType) {
  if (!accountType) {
    return '-'
  }

  return accountType.charAt(0) + accountType.slice(1).toLowerCase()
}

function formatIban(iban) {
  if (!iban) {
    return '-'
  }

  return iban
    .replace(/\s+/g, '')
    .replace(/(.{4})/g, '$1 ')
    .trim()
}

function formatMoney(value) {
  return Number(value ?? 0).toLocaleString('nl-NL', {
    style: 'currency',
    currency: 'EUR',
  })
}

onMounted(() => {
  fetchAccounts()
})
</script>
