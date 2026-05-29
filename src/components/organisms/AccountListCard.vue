<template>
  <div class="bg-white border border-gray-300 rounded shadow-sm w-full mb-8">
    <!-- Header Section -->
    <div class="p-4 sm:p-5 border-b border-gray-300 flex items-center gap-3">
      <!-- Wallet outline icon (default) -->
      <svg
        v-if="iconType !== 'savings'"
        xmlns="http://www.w3.org/2000/svg"
        class="w-6 h-6 text-[#ff6200]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="1.5"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
        />
      </svg>
      <!-- Piggy bank icon for savings -->
      <svg
        v-else
        xmlns="http://www.w3.org/2000/svg"
        class="w-6 h-6 fill-[#ff6200]"
        viewBox="0 0 100 100"
      >
        <path
          style="
            text-indent: 0;
            text-transform: none;
            direction: ltr;
            block-progression: tb;
            baseline-shift: baseline;
          "
          d="M51.016 957.253c-6.106 0-11.125 5.02-11.125 11.125s5.02 11.093 11.125 11.093 11.094-4.988 11.094-11.093c0-6.106-4.989-11.125-11.094-11.125m0 4.218c3.836 0 6.875 3.071 6.875 6.907a6.826 6.826 0 0 1-6.875 6.875c-3.836 0-6.906-3.04-6.906-6.875a6.88 6.88 0 0 1 6.906-6.907m28.937 15.782a2 2 0 0 0-.312.03c-8.248 1.5-13.967 5.778-18.094 11.063a2 2 0 0 0-.187-.062c-3.042-.545-6.94-1.031-10.344-1.031-10.038 0-19.163 2.662-25.906 7.094-5.685 3.735-9.737 8.88-10.875 14.718a4.76 4.76 0 0 1-2.563-1.562c-.955-1.114-1.562-2.833-1.562-5.125a2.1 2.1 0 0 0-2.125-2.156 2.1 2.1 0 0 0-2.094 2.156c0 3.044.833 5.791 2.594 7.844 1.346 1.568 3.248 2.645 5.437 3.062.404 7.745 6.002 14.314 13.969 18.625v13.469a2.1 2.1 0 0 0 2.125 2.094h9a2.1 2.1 0 0 0 1.781-1l5.719-9.25c1.48.115 2.987.25 4.5.25 1.524 0 2.98-.127 4.437-.25l5.75 9.25a2.1 2.1 0 0 0 1.813 1h9a2.1 2.1 0 0 0 2.094-2.094v-13.438c4.375-2.362 7.975-5.39 10.437-8.968h7.469a2.1 2.1 0 0 0 2.094-2.094v-17a2.1 2.1 0 0 0-2.094-2.125h-7.563a28.5 28.5 0 0 0-6.968-7.219l4.53-14.531a2.1 2.1 0 0 0-2.062-2.75m-3.093 5.062-3.875 12.406a2 2 0 0 0-.031.157 2 2 0 0 0-.062.28v.188a2 2 0 0 0 0 .156v.063l.03.125a2 2 0 0 0 .032.156v.062l.03.062a2 2 0 0 0 .032.157l.03.063a2 2 0 0 0 .063.125l.03.062.063.094a2 2 0 0 0 .156.25 2 2 0 0 0 .125.094l.031.062a2 2 0 0 0 .094.094 2.1 2.1 0 0 0 .594.375c3.183 2.098 5.778 4.756 7.469 7.593a2.1 2.1 0 0 0 1.812 1.032h6.406v12.78h-6.375a2.1 2.1 0 0 0-1.812 1.032c-2.134 3.515-5.82 6.68-10.625 9.063a2.1 2.1 0 0 0-1.188 1.906v12.5h-5.718l-5.782-9.313a2.1 2.1 0 0 0-2.031-.968c-1.767.187-3.52.28-5.344.28-1.846 0-3.663-.064-5.406-.25a2.1 2.1 0 0 0-2.031.97l-5.75 9.28h-5.719v-12.468a2.1 2.1 0 0 0-1.187-1.906c-8.028-3.964-12.813-10-12.813-16.5 0-5.488 3.357-10.638 9.281-14.531s14.333-6.375 23.625-6.375c2.417 0 5.335.334 7.875.718a47 47 0 0 0-1.781 3.219 2.117 2.117 0 0 0 3.781 1.906c3.38-6.759 7.927-12.451 15.969-15zm-4.844 19.063a4 4 0 1 0 0 8 4 4 0 0 0 0-8"
          overflow="visible"
          transform="translate(0 -952.362)"
        />
      </svg>
      <h2 class="text-lg font-semibold text-[#ff6200]">{{ title }}</h2>
    </div>

    <!-- Account Row Section -->
    <div class="flex flex-col">
      <div
        v-for="(account, index) in accounts"
        :key="account.id"
        @click="emit('select', account)"
        class="flex justify-between items-center p-4 sm:p-5 cursor-pointer hover:bg-gray-50 transition-colors duration-150"
        :class="{ 'border-t border-gray-200': index > 0 }"
      >
        <!-- Left Side: Account Details -->
        <div class="flex flex-col gap-1">
          <span class="font-bold text-gray-800 text-base">
            {{ formatName(account, user) }}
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
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-5 h-5 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="1.5"
          >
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
    default: 'Current accounts',
  },
  iconType: {
    type: String,
    default: 'wallet',
  },
  accounts: {
    type: Array,
    required: true,
  },
  user: {
    type: Object,
    default: null,
  },
})

const formatName = (account, user) => {
  if (account.accountType === 'SAVINGS') {
    return 'Oranje Savings Account'
  }

  if (!user) return 'Account Holder'
  // Example "Hr M Volkov" if prefix provided, mapping basic first/last name
  return `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Account Holder'
}

const formatIban = (iban) => {
  if (!iban) return ''
  // Format IBAN evenly by 4 characters to replicate standard standard format like NL78 INGB 0390 7738 83
  return iban
    .replace(/\s+/g, '')
    .replace(/(.{4})/g, '$1 ')
    .trim()
}

const formatBalance = (balance) => {
  return Number(balance).toLocaleString('nl-NL', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

const emit = defineEmits(['select'])
</script>
