<template>
  <p v-if="error" class="text-red-500 mt-2">
    {{ error }}
  </p>
  <form class="max-w-xl mx-auto bg-white rounded-xl shadow p-6">
    <h2 class="text-2xl font-bold text-orange-500 mb-6">
      {{ isApproveMode ? 'Approve User' : 'Change Account Limits' }}
    </h2>

    <FormField
      label="Daily Limit"
      id="dailyLimit"
      v-model="dailyLimit"
      type="number"
      :error="errors.dailyLimit"
    />
    <FormField
      label="Absolute Limit"
      id="absoluteLimit"
      v-model="absoluteLimit"
      type="number"
      :error="errors.absoluteLimit"
    />

    <BaseButton
      @click.prevent="submitForm"
      :disabled="loading"
      class="bg-orange-500 hover:bg-orange-600 text-white font-bold mt-2"
    >
      <LoadingSpinner v-if="loading" />
      <span v-else>
        {{ isApproveMode ? 'Save Limits & Approve' : 'Save Limits' }}
      </span>
    </BaseButton>
  </form>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import FormField from '@/components/molecules/FormField.vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { usersService } from '@/services/usersService'
import { accountService } from '@/services/accountService'
import LoadingSpinner from '../atoms/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()

const dailyLimit = ref('')
const absoluteLimit = ref('')
const loading = ref(false)
const error = ref(null)

const errors = reactive({
  dailyLimit: '',
  absoluteLimit: '',
})

const isApproveMode = computed(() => route.name === 'ApproveUserLimits')

function validateForm() {
  errors.dailyLimit = ''
  errors.absoluteLimit = ''

  let isValid = true

  if (dailyLimit.value === '' || dailyLimit.value === null) {
    errors.dailyLimit = 'Daily limit is required.'
    isValid = false
  } else if (Number(dailyLimit.value) < 0) {
    errors.dailyLimit = 'Daily limit must be 0 or positive.'
    isValid = false
  }

  if (absoluteLimit.value === '' || absoluteLimit.value === null) {
    errors.absoluteLimit = 'Absolute limit is required.'
    isValid = false
  } else if (Number(absoluteLimit.value) > 0) {
    errors.absoluteLimit = 'Absolute limit must be 0 or negative.'
    isValid = false
  }

  return isValid
}

async function submitForm() {
  error.value = null

  if (!validateForm()) {
    return
  }

  loading.value = true

  const payload = {
    dailyLimit: Number(dailyLimit.value),
    absoluteLimit: Number(absoluteLimit.value),
  }

  try {
    if (isApproveMode.value) {
      await usersService.approveUser(route.params.userId, payload)
      router.push({ name: 'Users' })
    } else {
      await accountService.updateLimits(route.params.accountId, payload)
      router.push({ name: 'Accounts' })
    }

    // router.push({ name: 'Users' })
  } catch (err) {
    error.value = err.response?.data?.message || err.message || 'Something went wrong'
  } finally {
    loading.value = false
  }
}
</script>
