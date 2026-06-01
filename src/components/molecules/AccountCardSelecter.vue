<template>
  <div class="mb-6">
    <p class="block mb-2 text-lg font-bold text-orange-500">
      {{ label }}
    </p>

    <p class="text-sm font-medium mb-3">Your accounts</p>

    <!-- Selected account card -->
    <button type="button" class="w-full text-left relative cursor-pointer" @click="open = true">
      <AccountCardMini v-if="selectedAccount" :user="user" :account="selectedAccount" />

      <div v-else class="border rounded-xl p-4 text-gray-500">No account selected</div>

      <span class="absolute right-4 top-1/2 -translate-y-1/2 text-2xl text-gray-700">
        <ChevronRight />
      </span>
    </button>

    <p v-if="error" class="text-red-500 text-sm mt-2">
      {{ error }}
    </p>

    <!-- Modal -->
    <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div class="w-full max-w-2xl bg-white rounded shadow-xl p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-orange-500">Select an account</h2>

          <button
            type="button"
            class="text-3xl text-orange-500 cursor-pointer"
            @click="open = false"
          >
            ×
          </button>
        </div>

        <p class="text-sm font-bold mb-3">Your accounts</p>

        <div class="space-y-3">
          <button
            v-for="account in accounts"
            :key="account.id"
            type="button"
            class="w-full text-left border rounded-xl p-4 flex items-center gap-12 cursor-pointer hover:bg-blue-100"
            :class="temporarySelectedId == account.id ? 'border-orange-500' : 'border-gray-300'"
            @click="temporarySelectedId = account.id"
          >
            <AccountCardMini
              :user="user"
              :account="account"
              class="border-0 mb-0 flex-1 shadow-none"
            />

            <span
              class="w-6 h-6 rounded-full border flex items-center justify-center"
              :class="temporarySelectedId == account.id ? 'border-orange-500' : 'border-gray-400'"
            >
              <span
                v-if="temporarySelectedId == account.id"
                class="w-3 h-3 bg-orange-500 rounded-full"
              />
            </span>
          </button>
        </div>

        <div class="flex justify-end mt-6">
          <BaseButton
            class="bg-orange-500 hover:bg-orange-600 text-white font-bold"
            @click="confirmSelection"
          >
            Select account
          </BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import AccountCardMini from './AccountCardMini.vue'
import BaseButton from '../atoms/BaseButton.vue'
import { ChevronRight } from 'lucide-vue-next'

const props = defineProps({
  modelValue: {
    type: [String, Number, null],
    default: null,
  },
  accounts: {
    type: Array,
    required: true,
  },
  user: {
    type: Object,
    default: null,
  },
  label: {
    type: String,
    default: 'From',
  },
  error: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const open = ref(false)
const temporarySelectedId = ref(props.modelValue)

const selectedAccount = computed(() => {
  return (
    props.accounts.find((account) => account.id == props.modelValue) || props.accounts[0] || null
  )
})

watch(
  () => props.accounts,
  (accounts) => {
    if (!props.modelValue && accounts.length > 0) {
      emit('update:modelValue', accounts[0].id)
    }
  },
  { immediate: true },
)

watch(
  () => props.modelValue,
  (value) => {
    temporarySelectedId.value = value
  },
)

function confirmSelection() {
  emit('update:modelValue', temporarySelectedId.value)
  open.value = false
}
</script>
