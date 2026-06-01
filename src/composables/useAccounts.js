import { computed } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { accountService } from '@/services/accountService'
import { useAuthStore } from '@/stores/auth'

export function useAccounts() {
  const authStore = useAuthStore()
  const query = useQuery({
    queryKey: ['my-accounts-details', authStore.user?.id],
    queryFn: accountService.getMyDetails,
    enabled: computed(() => !!authStore.user?.id),
    staleTime: 1000 * 60 * 5,
  })

  const accounts = computed(() => query.data.value?.accounts || [])

  const totalBalance = computed(() => query.data.value?.totalBalance || 0)

  const checkingAccounts = computed(
    () => accounts.value.filter((a) => a.accountType === 'CHECKING') || [],
  )

  const savingsAccounts = computed(
    () => accounts.value.filter((a) => a.accountType === 'SAVINGS') || [],
  )

  function getAccountById(id) {
    return accounts.value.find((a) => a.id == id)
  }

  return {
    ...query,
    accounts,
    totalBalance,
    checkingAccounts,
    savingsAccounts,
    getAccountById,
  }
}
