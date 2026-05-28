<template>
    <div class="h-full flex flex-col">
        <h2 class="text-xl font-black text-gray-800 mb-6 uppercase tracking-wide text-center">Select
            Account</h2>
        <div class="grid grid-cols-1 gap-4 overflow-y-auto pr-2">
            <AtmAccountItem v-for="account in accounts" :key="account.id" :account="account"
                @select="$emit('selectAccount', $event)" />
        </div>
    </div>
</template>

<script setup>
import AtmAccountItem from '@/components/molecules/AtmAccountItem.vue'

defineProps({ accounts: Array })
defineEmits(['selectAccount'])
</script>