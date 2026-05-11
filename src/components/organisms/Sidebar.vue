<template>
  <aside class="w-64 bg-gray-200 h-full flex flex-col">
    <!-- Nav -->
    <nav class="flex-1 p-4 space-y-2">
      <NavItem label="Overview" to="/overview" />
      <NavItem label="Accounts" />
      <NavItem label="Transactions" />
      <NavItem label="Cards" />
      <NavItem label="Settings" />
    </nav>
  </aside>
</template>

<script setup>
import NavItem from '../molecules/NavItem.vue'
</script>
