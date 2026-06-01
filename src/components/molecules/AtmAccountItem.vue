<template>
    <button @click="$emit('select', account)"
        class="text-left w-full px-5 py-6 rounded-xl border-4 transition-all duration-150 flex justify-between items-center border-gray-300 bg-white hover:border-orange-300 hover:shadow-lg active:scale-95">
        <div>
            <div class="text-xl font-bold text-gray-800">{{ account.iban }}</div>
            <div class="text-sm font-semibold text-gray-500 uppercase">{{ account.accountType }}</div>
        </div>
        <div class="text-2xl font-black text-gray-800">
            €{{ formatBalance(account.balance) }}
        </div>
    </button>
</template>

<script setup>
defineProps({
    account: { type: Object, required: true }
})

defineEmits(['select'])

function formatBalance(bal) {
    if (bal === undefined || bal === null) return '0.00'
    return Number(bal).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
</script>