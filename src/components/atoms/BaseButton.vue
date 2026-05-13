<template>
  <button :class="classes" @click="emit('click', $event)">
    <slot></slot>
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  primary: Boolean,
})

const emit = defineEmits(['click'])

const classes = computed(() =>
  props.primary
    ? 'px-4 py-2 rounded-lg bg-blue-900 text-white cursor-pointer'
    : 'px-4 py-2 rounded-lg border cursor-pointer',
)
</script>
