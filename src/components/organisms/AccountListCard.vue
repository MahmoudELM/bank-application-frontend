<template>
    <div class="bg-white border border-gray-300 rounded shadow-sm w-full max-w-3xl mx-auto mb-8">
        <!-- Header Section -->
        <div class="p-4 sm:p-5 border-b border-gray-300 flex items-center gap-3">
            <!-- Wallet outline icon -->
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-[#ff6200]" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round"
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            <h2 class="text-lg font-semibold text-[#ff6200]">{{ title }}</h2>
        </div>

        <!-- Account Row Section -->
        <div class="flex flex-col">
            <div v-for="(account, index) in accounts" :key="account.id"
                class="flex justify-between items-center p-4 sm:p-5 cursor-pointer hover:bg-gray-50 transition-colors duration-150"
                :class="{ 'border-t border-gray-200': index > 0 }">
                <!-- Left Side: Account Details -->
                <div class="flex flex-col gap-1">
                    <span class="font-bold text-gray-800 text-base">
                        {{ formatName(user) }}
                    </span>
                    <span class="text-sm font-normal text-gray-600">
                        {{ formatIban(account.iban) }}
                    </span>
                </div>

                <!-- Right Side: Balance & Navigation -->
                <div class="flex items-center gap-4">
                    <span class="font-bold text-gray-800 text-base">
                        EUR {{ formatBalance(account.balance) }}
                    </span>
                    <!-- Chevron Right Icon -->
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-gray-500" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                </div>
            </div>

            <!-- Empty State handling -->
            <div v-if="accounts.length === 0" class="p-5 text-gray-500 text-center">
                No accounts found.
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    title: {
        type: String,
        default: 'Current accounts'
    },
    accounts: {
        type: Array,
        required: true,
    },
    user: {
        type: Object,
        default: null
    }
});

const formatName = (user) => {
    if (!user) return 'Account Holder';
    // Example "Hr M Volkov" if prefix provided, mapping basic first/last name
    return `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Account Holder';
};

const formatIban = (iban) => {
    if (!iban) return '';
    // Format IBAN evenly by 4 characters to replicate standard standard format like NL78 INGB 0390 7738 83
    return iban.replace(/\s+/g, '').replace(/(.{4})/g, '$1 ').trim();
};

const formatBalance = (balance) => {
    return Number(balance).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
};
</script>
