<template>
    <button class="base-button">
        <slot></slot>
    </button>
</template>

<style scoped>
.base-button {
    padding: 0.5rem 1rem;
    border-radius: 4px;
    background-color: #007bff;
    color: white;
    border: none;
    cursor: pointer;
}

.base-button:hover {
    background-color: #0056b3;
}
</style>
