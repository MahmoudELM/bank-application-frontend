<template>
    <div
        class="bg-white rounded-lg shadow-sm border-l-4 border-orange-500 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between mb-4 hover:shadow-md transition-shadow">
        <div class="flex flex-col mb-2 sm:mb-0">
            <span class="text-sm text-gray-500 font-medium tracking-wide">
                {{ account.accountType }}
            </span>
            <span class="text-lg font-semibold text-gray-800 tracking-tight">
                {{ account.iban }}
            </span>
        </div>
        <div class="flex flex-col items-start sm:items-end">
            <span class="text-xs text-gray-500 mb-1">Available Balance</span>
            <span class="text-2xl font-bold" :class="account.balance >= 0 ? 'text-gray-900' : 'text-red-600'">
                &euro; {{ formattedBalance }}
            </span>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
    account: {
        type: Object,
        required: true,
    },
});

const formattedBalance = computed(() => {
    return Number(props.account.balance).toLocaleString('nl-NL', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
});
</script>
