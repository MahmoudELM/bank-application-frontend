<template>
  <table class="w-full border-collapse border">
    <thead>
      <tr class="bg-gray-100">
        <th class="border p-2 text-left">Name</th>
        <th class="border p-2 text-left">Email</th>
        <!-- add more or change it according to your own design and needs -->
      </tr>
    </thead>

    <tbody>
      <tr v-for="user in users" :key="user.id">
        <td class="border p-2">{{ user.name }}</td>
        <td class="border p-2">{{ user.email }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  users: Array,
})
</script>
