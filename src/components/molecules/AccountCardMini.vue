<template>
  <div v-if="account" class="border rounded-xl p-4 mb-6 bg-white shadow-sm">
    <p class="font-semibold text-lg">{{ account.accountType + ' ACCOUNT' }}</p>
    <p class="text-gray-700">{{ user.firstName }} {{ user.lastName }}</p>
    <p class="text-gray-600">€ {{ account.balance }}</p>
    <p class="text-sm text-gray-500">{{ account.iban }}</p>
  </div>
</template>

<script setup>
defineProps({
  user: Object,
  account: Object,
})
</script>
