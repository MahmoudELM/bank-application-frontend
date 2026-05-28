<template>
    <div class="h-full flex flex-col justify-center">
        <h2 class="text-2xl font-black text-gray-800 mb-8 uppercase tracking-wide text-center">Select Transaction</h2>
        <div class="flex flex-col gap-6">
            <AtmButton variant="action" @click="$emit('selectAction', 'WITHDRAW')">
                CASH WITHDRAWAL
            </AtmButton>
            <AtmButton variant="action-green" @click="$emit('selectAction', 'DEPOSIT')">
                CASH DEPOSIT
            </AtmButton>
        </div>
    </div>
</template>

<script setup>
import AtmButton from '@/components/atoms/AtmButton.vue'

defineEmits(['selectAction'])
</script>