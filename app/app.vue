<template>
  <div>
    <h1>Users</h1>
    <ul>
      <li v-for="user in users" :key="user.id">{{ user.name }} ({{ user.email }})</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
interface User {
  id: number;
  email: string;
  name: string | null;
}

const { data: users } = await useFetch<User[]>('/api/users');
</script>
