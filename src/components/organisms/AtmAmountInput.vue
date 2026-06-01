<template>
    <div class="h-full flex flex-col">
        <h2 class="text-xl font-black text-gray-800 mb-4 uppercase tracking-wide text-center">
            Enter Amount to {{ actionType }}
        </h2>

        <div v-if="actionError"
            class="bg-red-100 border-2 border-red-400 text-red-700 p-3 rounded-xl mb-4 text-center font-bold shadow-sm">
            {{ actionError }}
        </div>

        <!-- Amount Display -->
        <div class="mx-auto mb-4 w-full max-w-sm">
            <div class="bg-white border-4 border-gray-300 rounded-xl p-4 text-right shadow-inner">
                <span class="text-gray-400 font-bold text-xl mr-2">€</span>
                <span class="text-4xl font-black font-mono tracking-wider text-gray-800">
                    {{ modelValue || '0.00' }}
                </span>
            </div>
        </div>

        <!-- Numpad & Proceed -->
        <div class="flex-1 flex gap-4 pb-2">
            <!-- Numpad -->
            <div class="grid grid-cols-3 gap-2 w-2/3">
                <AtmButton v-for="n in [1, 2, 3, 4, 5, 6, 7, 8, 9]" :key="n" variant="numpad" @click="appendNumber(n)">
                    {{ n }}
                </AtmButton>
                <AtmButton variant="numpad-red" @click="appendNumber('delete')">
                    DEL
                </AtmButton>
                <AtmButton variant="numpad" @click="appendNumber(0)">
                    0
                </AtmButton>
                <AtmButton variant="numpad" @click="appendNumber('.')">
                    .
                </AtmButton>
            </div>

            <!-- Proceed Button -->
            <div class="flex w-1/3">
                <AtmButton variant="proceed" :disabled="isProcessing || !modelValue || modelValue === '0'"
                    @click="$emit('proceed')">
                    <span v-if="isProcessing">...</span>
                    <span v-else>PROCEED</span>
                </AtmButton>
            </div>
        </div>
    </div>
</template>

<script setup>
import AtmButton from '@/components/atoms/AtmButton.vue'

const props = defineProps({
    actionType: String,
    actionError: String,
    isProcessing: Boolean,
    modelValue: String
})

const emit = defineEmits(['update:modelValue', 'proceed'])

function appendNumber(num) {
    let current = props.modelValue;
    if (num === 'delete') {
        emit('update:modelValue', current.slice(0, -1));
        return;
    }
    if (num === '.' && current.includes('.')) return;
    // Limit decimal places
    if (current.includes('.')) {
        const decimals = current.split('.')[1];
        if (decimals && decimals.length >= 2) return;
    }
    if (current === '0' && num !== '.') {
        current = String(num);
    } else {
        current += String(num);
    }
    emit('update:modelValue', current);
}
</script>