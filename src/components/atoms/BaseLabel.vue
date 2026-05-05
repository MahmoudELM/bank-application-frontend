<template>
  <label :for="forId" class="block mb-1 text-md text-gray-700">
    {{ text }}
  </label>
</template>

<script setup>
const props = defineProps({
  forId: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
})
</script>
