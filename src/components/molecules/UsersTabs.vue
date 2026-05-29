<template>
  <div class="flex gap-2 mb-4">
    <BaseButton :primary="activeTab === 'approved'" @click="emit('change', 'approved')">
      Approved
    </BaseButton>

    <BaseButton :primary="activeTab === 'not-approved'" @click="emit('change', 'not-approved')">
      Not Approved
    </BaseButton>
  </div>
</template>

<script setup>
import BaseButton from '../atoms/BaseButton.vue'

defineProps({
  activeTab: String,
})

const emit = defineEmits(['change'])
</script>
