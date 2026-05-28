<template>
    <div class="h-full flex flex-col justify-center items-center">
        <div v-if="actionSuccess"
            class="bg-green-100 border-4 border-green-500 text-green-800 p-8 rounded-2xl mb-8 text-center shadow-md w-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-20 w-20 mx-auto text-green-600 mb-4" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 class="text-3xl font-black uppercase mb-2">Success</h2>
            <p class="text-xl font-bold">{{ actionSuccess }}</p>
            <p class="mt-4 text-gray-600 font-semibold">New Balance: €{{ formattedBalance }}</p>
        </div>

        <div class="flex flex-col gap-4 w-full px-8">
            <AtmButton variant="primary" @click="$emit('reset')">
                ANOTHER TRANSACTION
            </AtmButton>
            <AtmButton variant="secondary" @click="$emit('exit')">
                FINISH & EXIT
            </AtmButton>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import AtmButton from '@/components/atoms/AtmButton.vue'

const props = defineProps({
    actionSuccess: String,
    accountBalance: [Number, String]
})

defineEmits(['reset', 'exit'])

const formattedBalance = computed(() => {
    const bal = props.accountBalance
    if (bal === undefined || bal === null) return '0.00'
    return Number(bal).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
})
</script>