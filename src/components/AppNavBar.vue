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
  <nav class="bg-[#2563EB] text-white shadow p-4 flex justify-between items-center max-w-[1440px] mx-auto">
    <router-link to="/" class="font-bold text-xl text-white">Ticketer</router-link>
    <div class="space-x-4">
      <template v-if="token">
        <router-link to="/dashboard" class="text-white ">Dashboard</router-link>
        <router-link to="/tickets" class="text-white ">Tickets</router-link>
        <button @click="handleLogout" class="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
      </template>
      <template v-else>
        <router-link to="/auth/login" class="text-white ">Login</router-link>
        <router-link to="/auth/signup" class="text-white ">Signup</router-link>
      </template>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'AppNavBar' // Multi-word component name to satisfy ESLint
};
</script>
