<template>
  <div class="h-screen flex flex-col bg-gray-100">
    <!-- Header -->
    <Header />

    <!-- Body -->
    <div class="flex flex-1 overflow-hidden">
      <!-- Sidebar -->
      <Sidebar class="hidden md:flex" />

      <!-- Main content -->
      <main class="flex-1 p-4 md:p-6 overflow-auto">
        <RouterView />
        <!-- <slot /> -->
      </main>
    </div>
  </div>
</template>

<script setup>
import Header from '../organisms/Header.vue'
import Sidebar from '../organisms/Sidebar.vue'
import { RouterView } from 'vue-router'
</script>
