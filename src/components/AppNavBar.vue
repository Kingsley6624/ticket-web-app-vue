<script setup>

import { useRouter } from 'vue-router';
import { token as authToken } from '../store/auth';

const token = authToken;
const router = useRouter();

const handleLogout = () => {
  localStorage.removeItem('ticketapp_session');
  token.value = null;
  router.push('/');
};
</script>

<template>
  <nav class="bg-white shadow p-4 flex justify-between items-center max-w-[1440px] mx-auto">
    <router-link to="/" class="font-bold text-xl text-blue-600">TicketApp</router-link>
    <div class="space-x-4">
      <template v-if="token">
        <router-link to="/dashboard" class="text-gray-700 hover:text-blue-600">Dashboard</router-link>
        <router-link to="/tickets" class="text-gray-700 hover:text-blue-600">Tickets</router-link>
        <button @click="handleLogout" class="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
      </template>
      <template v-else>
        <router-link to="/auth/login" class="text-gray-700 hover:text-blue-600">Login</router-link>
        <router-link to="/auth/signup" class="text-gray-700 hover:text-blue-600">Signup</router-link>
      </template>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'AppNavBar' // Multi-word component name to satisfy ESLint
};
</script>
