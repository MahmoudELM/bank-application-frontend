<template>
  <div class="mb-2">
    <BaseLabel :forId="id" :text="label" />

    <BaseInput
      :id="id"
      :type="type"
      :modelValue="modelValue"
      :placeholder="placeholder"
      @update:modelValue="emit('update:modelValue', $event)"
    />

    <p v-if="error" class="text-red-500 text-sm">
      {{ error }}
    </p>
  </div>
</template>

<script setup>
import BaseInput from '../atoms/BaseInput.vue'
import BaseLabel from '../atoms/BaseLabel.vue'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  modelValue: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: 'text',
  },
  error: {
    type: String,
    default: null,
  },
  placeholder: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])
</script>
