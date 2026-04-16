<script setup>
import BaseButton from '../atoms/BaseButton.vue'
</script>

<template>
    <div class="search-bar">
        <input type="text" placeholder="Search..." class="search-input" />
        <BaseButton>Search</BaseButton>
    </div>
</template>

<style scoped>
.search-bar {
    display: flex;
    gap: 0.5rem;
}

.search-input {
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 4px;
}
</style>
