<template>
  <div class="px-3 py-2 rounded-lg text-gray-600 hover:bg-white hover:text-blue-900 cursor-pointer">
    {{ label }}
  </div>
</template>

<script setup>
defineProps({
  label: String,
})
</script>
