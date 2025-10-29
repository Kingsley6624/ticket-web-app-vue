<template>
  <div class="max-w-[1440px] mx-auto p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Dashboard</h1>
      <button @click="handleLogout" class="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="card bg-white p-4 rounded shadow">Total Tickets: {{ stats.total }}</div>
      <div class="card bg-green-100 p-4 rounded shadow">Open: {{ stats.open }}</div>
      <div class="card bg-amber-100 p-4 rounded shadow">In Progress: {{ stats.in_progress }}</div>
      <div class="card bg-gray-200 p-4 rounded shadow">Closed: {{ stats.closed }}</div>
    </div>

    <router-link to="/tickets" class="mt-6 inline-block bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700">
      Manage Tickets
    </router-link>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const tickets = ref([]);

onMounted(() => {
  if (!localStorage.getItem('ticketapp_session')) router.push('/auth/login');
  tickets.value = JSON.parse(localStorage.getItem('tickets') || '[]');
});

const stats = computed(() => ({
  total: tickets.value.length,
  open: tickets.value.filter(t => t.status === 'open').length,
  in_progress: tickets.value.filter(t => t.status === 'in_progress').length,
  closed: tickets.value.filter(t => t.status === 'closed').length,
}));

const handleLogout = () => {
  localStorage.removeItem('ticketapp_session');
  router.push('/auth/login');
};
</script>

<style scoped>
.card {
  transition: transform 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
}
</style>
