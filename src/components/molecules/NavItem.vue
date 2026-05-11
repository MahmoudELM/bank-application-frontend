<template>
  <router-link
    v-if="to"
    :to="to"
    class="block px-3 py-2 rounded-lg text-gray-600 hover:bg-white hover:text-blue-900 cursor-pointer"
    active-class="bg-white text-blue-900 font-medium shadow-sm"
  >
    {{ label }}
  </router-link>
  <div v-else class="px-3 py-2 rounded-lg text-gray-600 hover:bg-white hover:text-blue-900 cursor-pointer">
    {{ label }}
  </div>
</template>

<script setup>
defineProps({
  label: String,
  to: {
    type: [String, Object],
    default: null,
  },
})
</script>
