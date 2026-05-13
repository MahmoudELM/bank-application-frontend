<template>
  <div
    class="h-full flex flex-col items-center justify-center bg-gradient-to-r from-orange-500 to-amber-600 text-white"
  >
    <h1 class="text-4xl font-bold mb-6 text-center">Welcome {{ name }}. Waiting for approval.</h1>

    <p class="text-lg mb-8 text-center max-w-md">
      Your trusted partner for all your banking needs.
    </p>
  </div>
</template>

<script setup>
defineProps({
  name: String,
})
</script>
