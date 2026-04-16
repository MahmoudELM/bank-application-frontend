<script setup>
import SearchBar from '../molecules/SearchBar.vue'
</script>

<template>
    <header class="app-header">
        <div class="logo">BankApp</div>
        <SearchBar />
    </header>
</template>

<style scoped>
.app-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background-color: #f8f9fa;
    border-bottom: 1px solid #dee2e6;
}

.logo {
    font-size: 1.5rem;
    font-weight: bold;
}
</style>
