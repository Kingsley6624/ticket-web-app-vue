<template>
  <div class="max-w-[1440px] mx-auto p-6 flex flex-col items-center min-h-screen justify-center">
    <h1 class="text-3xl font-bold mb-6">Sign Up</h1>

    <form @submit.prevent="onSubmit" class="bg-white p-6 rounded shadow w-full md:w-1/3 grid gap-4">
      <input v-model="name" type="text" placeholder="Full Name" class="p-2 border rounded w-full" />
      <p v-if="errors.name" class="text-red-500 text-sm">{{ errors.name }}</p>

      <input v-model="email" type="email" placeholder="Email" class="p-2 border rounded w-full" />
      <p v-if="errors.email" class="text-red-500 text-sm">{{ errors.email }}</p>

      <input v-model="password" type="password" placeholder="Password" class="p-2 border rounded w-full" />
      <p v-if="errors.password" class="text-red-500 text-sm">{{ errors.password }}</p>

      <input v-model="confirmPassword" type="password" placeholder="Confirm Password" class="p-2 border rounded w-full" />
      <p v-if="errors.confirmPassword" class="text-red-500 text-sm">{{ errors.confirmPassword }}</p>

      <p v-if="errors.general" class="text-red-500 text-sm">{{ errors.general }}</p>

      <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded">
        Sign Up
      </button>
    </form>

    <p class="mt-4">
      Already have an account?
      <router-link to="/auth/login" class="text-blue-600 underline">Login</router-link>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const name = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const errors = ref({});

const onSubmit = () => {
  errors.value = {};
  if (!name.value) errors.value.name = 'Name is required';
  if (!email.value) errors.value.email = 'Email is required';
  if (!password.value) errors.value.password = 'Password is required';
  if (!confirmPassword.value) errors.value.confirmPassword = 'Please confirm password';
  if (password.value && confirmPassword.value && password.value !== confirmPassword.value) {
    errors.value.confirmPassword = 'Passwords do not match';
  }

  if (Object.keys(errors.value).length) return;

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  if (users.find(u => u.email === email.value)) {
    errors.value.general = 'Email already registered';
    return;
  }

  users.push({ name: name.value, email: email.value, password: password.value });
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('ticketapp_session', 'valid_token');
  router.push('/dashboard');
};
</script>
