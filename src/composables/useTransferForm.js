import { reactive, ref } from 'vue'
import { transactionService } from '@/services/transactionService'
import { useQueryClient } from '@tanstack/vue-query'
import { useAuthStore } from '@/stores/auth'

export function useTransferForm() {
  const loading = ref(false)
  const error = ref('')
  const errors = ref({})

  const queryClient = useQueryClient()
  const authStore = useAuthStore()

  const form = reactive({
    fromIban: '',
    toIban: '',
    amount: '',
    description: '',
  })

  function validate() {
    errors.value = {}

    if (!form.fromIban) {
      errors.value.fromIban = 'From IBAN is required'
    }

    if (!form.toIban) {
      errors.value.toIban = 'To IBAN is required'
    }

    if (!form.amount) {
      errors.value.amount = 'Amount is required'
    } else if (Number(form.amount) <= 0) {
      errors.value.amount = 'Amount must be greater than 0'
    }

    return Object.keys(errors.value).length === 0
  }

  async function submit() {
    if (!validate()) return false

    loading.value = true
    error.value = ''

    try {
      await transactionService.transfer({
        fromIBAN: form.fromIban,
        toIBAN: form.toIban,
        amount: form.amount,
        description: form.description,
      })

      await queryClient.invalidateQueries({
        queryKey: ['my-accounts-details', authStore.user?.id],
      })

      return true
    } catch (err) {
      const response = err.response?.data
      if (response && typeof response === 'object' && !response.message) {
        errors.value = { ...response }
        return false
      } else {
        error.value = response?.message || err.message || 'Transfer failed'
      }

      return false
    } finally {
      loading.value = false
    }
  }

  return {
    form,
    loading,
    error,
    errors,
    submit,
  }
}
