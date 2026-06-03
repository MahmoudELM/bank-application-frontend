<template>
    <button :class="buttonClass" :disabled="disabled" @click="$emit('click', $event)">
        <slot></slot>
    </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    variant: { type: String, default: 'primary' },
    disabled: { type: Boolean, default: false }
})

defineEmits(['click'])

const buttonClass = computed(() => {
    const base = 'active:scale-95 transition'
    switch (props.variant) {
        case 'action':
            return `${base} w-full bg-blue-600 hover:bg-blue-700 text-white text-3xl font-black rounded-xl shadow-lg py-8 tracking-widest`
        case 'action-green':
            return `${base} w-full bg-green-600 hover:bg-green-700 text-white text-3xl font-black rounded-xl shadow-lg py-8 tracking-widest`
        case 'numpad':
            return `${base} bg-gray-200 hover:bg-gray-300 text-2xl font-black rounded-lg shadow`
        case 'numpad-red':
            return `${base} bg-red-200 hover:bg-red-300 text-red-800 text-xl font-bold rounded-lg shadow`
        case 'proceed':
            return `${base} w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:active:scale-100 text-white text-2xl font-black rounded-xl shadow-lg uppercase tracking-widest flex items-center justify-center`
        case 'primary':
            return `${base} w-full bg-blue-600 hover:bg-blue-700 text-white text-2xl font-black rounded-xl shadow-lg py-4`
        case 'secondary':
            return `${base} w-full bg-gray-600 hover:bg-gray-700 text-white text-xl font-bold rounded-xl shadow-lg py-4`
        default:
            return base
    }
})
</script>