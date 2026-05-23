<template>
  <div class="p-6 max-w-3xl mx-auto">
    <div
      v-if="error"
      class="text-red-500 mt-2 p-4 mx-auto bg-[#efe6c6] border-l-4 border-yellow-400"
    >
      {{ error }}
    </div>

    <form @submit.prevent="handleSubmit" class="max-w-xl mx-auto bg-white rounded-xl shadow p-6">
      <h2 class="text-2xl font-bold text-orange-500 mb-6">{{ title }}</h2>

      <!-- From account -->
      <div v-if="displayFromAccount && !showPickerAsFrom">
        <div class="block mb-1 text-lg font-bold text-orange-500">From</div>
        <AccountCardMini :user="user" :account="displayFromAccount" />
      </div>

      <!-- Selectable account when it belongs to FROM side -->
      <AccountCardSelecter
        v-if="showPickerAsFrom"
        v-model="selectedCheckingId"
        label="From"
        :accounts="checkingAccounts"
        :user="user"
        :error="errors.fromIban"
      />

      <!-- To account -->
      <div v-if="displayToAccount && !showPickerAsTo">
        <div class="block mb-1 text-lg font-bold text-orange-500">To</div>
        <AccountCardMini :user="user" :account="displayToAccount" />
      </div>

      <!-- Selectable account when it belongs to TO side -->
      <AccountCardSelecter
        v-if="showPickerAsTo"
        v-model="selectedCheckingId"
        label="To"
        :accounts="checkingAccounts"
        :user="user"
        :error="errors.toIban"
      />

      <FormField
        v-if="mode === 'employee-transfer'"
        id="fromIban"
        label="From IBAN"
        v-model="form.fromIban"
        :error="errors.fromIban"
      />

      <FormField
        v-if="mode === 'customer-transfer'"
        id="recipient"
        label="Recipient"
        v-model="recipient"
      />

      <FormField
        v-if="mode === 'customer-transfer' || mode === 'employee-transfer'"
        id="toIban"
        label="To IBAN"
        v-model="form.toIban"
        :error="errors.toIban"
      />

      <FormField
        id="amount"
        label="Amount"
        v-model.number="form.amount"
        type="number"
        :error="errors.amount"
      />

      <FormField id="description" label="Description" v-model="form.description" />

      <BaseButton class="bg-orange-500 hover:bg-orange-600 text-white font-bold mt-2">
        <LoadingSpinner v-if="loading" />
        <span v-else>Send Money</span>
      </BaseButton>
    </form>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useTransferForm } from '@/composables/useTransferForm'
import LoadingSpinner from '../atoms/LoadingSpinner.vue'
import FormField from '../molecules/FormField.vue'
import BaseButton from '../atoms/BaseButton.vue'
import AccountCardMini from '../molecules/AccountCardMini.vue'
import AccountCardSelecter from '../molecules/AccountCardSelecter.vue'

const props = defineProps({
  user: {
    type: Object,
    default: null,
  },
  fromAccount: {
    type: Object,
    default: null,
  },
  toAccount: {
    type: Object,
    default: null,
  },
  checkingAccounts: {
    type: Array,
    default: () => [],
  },
  mode: {
    type: String,
    required: true,
  },
})

const router = useRouter()
const recipient = ref('')

const selectedCheckingId = ref(
  props.fromAccount?.accountType === 'CHECKING'
    ? props.fromAccount.id
    : props.checkingAccounts?.[0]?.id || null,
)

const selectedCheckingAccount = computed(
  () => props.checkingAccounts.find((acc) => acc.id == selectedCheckingId.value) || null,
)

const showPickerAsFrom = computed(() => {
  return props.mode === 'deposit' || (props.mode === 'customer-transfer' && !props.fromAccount)
})

const showPickerAsTo = computed(() => {
  return props.mode === 'withdraw'
})

const displayFromAccount = computed(() => {
  if (props.mode === 'deposit') {
    return selectedCheckingAccount.value
  }

  if (props.mode === 'customer-transfer') {
    return props.fromAccount || selectedCheckingAccount.value
  }

  return props.fromAccount
})

const displayToAccount = computed(() => {
  if (props.mode === 'withdraw') {
    return selectedCheckingAccount.value
  }

  return props.toAccount
})

const title = computed(() => {
  if (props.mode === 'deposit') return 'Deposit'
  if (props.mode === 'withdraw') return 'Withdraw'
  return 'Transfer'
})

const { form, loading, error, errors, submit } = useTransferForm()

watch(
  displayFromAccount,
  (account) => {
    form.fromIban = account?.iban || ''
  },
  { immediate: true },
)

watch(
  displayToAccount,
  (account) => {
    form.toIban = account?.iban || ''
  },
  { immediate: true },
)

async function handleSubmit() {
  const success = await submit()

  if (success) {
    router.push({ name: 'Overview' })
  }
}
</script>
