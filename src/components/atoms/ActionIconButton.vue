<template>
  <button
    type="button"
    class="flex flex-col items-center gap-2 text-gray-900 cursor-pointer"
    @click="$emit('click')"
  >
    <span
      class="w-12 h-12 rounded-full bg-blue-900 text-white flex items-center justify-center hover:bg-indigo-800 transition"
    >
      <component :is="icon" class="w-8 h-8" />
    </span>

    <span class="text-base">
      {{ label }}
    </span>
  </button>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  icon: {
    type: [Object, Function],
    required: true,
  },
})

defineEmits(['click'])
</script>
