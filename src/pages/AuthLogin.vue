<template>
  <div class="max-w-[1440px] mx-auto p-6 flex flex-col items-center min-h-screen justify-center">
    <h1 class="text-3xl font-bold mb-6">Login</h1>

    <form @submit.prevent="onSubmit" class="bg-white p-6 rounded shadow w-full md:w-1/3 grid gap-4">
      <input v-model.trim="email" type="email" placeholder="Email" class="p-2 border rounded w-full" />
      <p v-if="errors.email" class="text-red-500 text-sm">{{ errors.email }}</p>

      <input v-model.trim="password" type="password" placeholder="Password" class="p-2 border rounded w-full" />
      <p v-if="errors.password" class="text-red-500 text-sm">{{ errors.password }}</p>

      <p v-if="errors.general" class="text-red-500 text-sm">{{ errors.general }}</p>

      <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded">
        Login
      </button>
    </form>

    <p class="mt-4">
      Don't have an account?
      <router-link to="/auth/signup" class="text-blue-600 underline">Sign Up</router-link>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const email = ref('');
const password = ref('');
const errors = ref({});

const onSubmit = () => {
  errors.value = {};

  if (!email.value) errors.value.email = 'Email is required';
  if (!password.value) errors.value.password = 'Password is required';
  if (Object.keys(errors.value).length) return;

  // Normalize email casing and trim inputs
  const inputEmail = email.value.trim().toLowerCase();
  const inputPassword = password.value.trim();

  // Read users from localStorage using the correct key
  const users = JSON.parse(localStorage.getItem('users') || '[]');

  const user = users.find(u => u.email.toLowerCase() === inputEmail && u.password === inputPassword);

  if (user) {
    localStorage.setItem('ticketapp_session', 'valid_token'); // Set session
    router.push('/dashboard'); // Redirect
  } else {
    errors.value.general = 'Invalid email or password';
  }
};
</script>
