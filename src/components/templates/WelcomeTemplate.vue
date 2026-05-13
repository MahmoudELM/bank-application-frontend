<template>
  <div class="h-screen flex flex-col bg-gray-100">
    <Header />
    <!-- Body -->
    <div class="flex flex-1 overflow-hidden">
      <main class="flex-1 overflow-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from '../organisms/Header.vue'
</script>
