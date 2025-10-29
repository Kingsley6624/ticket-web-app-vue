<template>
  <div class="max-w-[1440px] mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6">Ticket Management</h1>

    <!-- Inline Success/Error Message -->
    <div v-if="message.text" :class="message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'" 
         class="p-3 rounded mb-4">
      {{ message.text }}
    </div>

    <!-- Ticket Form -->
    <form @submit.prevent="onSubmit" class="bg-white p-6 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="col-span-1 md:col-span-1">
        <input v-model="form.title" placeholder="Title" class="p-2 border rounded w-full" />
        <p v-if="errors.title" class="text-red-500 text-sm">{{ errors.title }}</p>
      </div>

      <div class="col-span-1 md:col-span-1">
        <input v-model="form.status" placeholder="Status (open, in_progress, closed)" class="p-2 border rounded w-full" />
        <p v-if="errors.status" class="text-red-500 text-sm">{{ errors.status }}</p>
      </div>

      <div class="col-span-1 md:col-span-1">
        <input v-model="form.description" placeholder="Description" class="p-2 border rounded w-full" />
      </div>

      <div class="col-span-1 md:col-span-3">
        <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded">
          {{ editing ? 'Update' : 'Create' }}
        </button>
      </div>
    </form>

    <!-- Tickets Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div v-for="ticket in tickets" :key="ticket.id" :class="['card p-4 rounded shadow', statusColors[ticket.status]]">
        <h2 class="font-bold">{{ ticket.title }}</h2>
        <p v-if="ticket.description" class="mt-1">{{ ticket.description }}</p>
        <p class="mt-1">Status: {{ ticket.status }}</p>

        <!-- Delete Confirmation -->
        <div v-if="deleteConfirmId === ticket.id" class="mt-2 p-2 bg-red-50 border border-red-300 rounded">
          <p class="text-red-600 mb-2">Are you sure you want to delete this ticket?</p>
          <div class="flex gap-2">
            <button @click="confirmDelete(ticket.id)" class="bg-red-500 text-white px-2 py-1 rounded">Yes, Delete</button>
            <button @click="cancelDelete" class="bg-gray-300 px-2 py-1 rounded">Cancel</button>
          </div>
        </div>

        <!-- Actions -->
        <div v-else class="flex gap-2 mt-2">
          <button @click="handleEdit(ticket)" class="bg-yellow-500 px-2 py-1 rounded">Edit</button>
          <button @click="promptDelete(ticket.id)" class="bg-red-500 px-2 py-1 rounded">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue';

const tickets = ref([]);
const editing = ref(null);
const deleteConfirmId = ref(null);

const form = reactive({
  title: '',
  status: '',
  description: ''
});

const errors = reactive({
  title: '',
  status: ''
});

const message = reactive({
  text: '',
  type: '' // 'success' or 'error'
});

const statusColors = {
  open: 'bg-green-100',
  in_progress: 'bg-amber-100',
  closed: 'bg-gray-200'
};

// Load tickets from localStorage
onMounted(() => {
  tickets.value = JSON.parse(localStorage.getItem('tickets') || '[]');
});

// Helpers
const resetForm = () => {
  form.title = '';
  form.status = '';
  form.description = '';
  editing.value = null;
  errors.title = '';
  errors.status = '';
};

const validateForm = () => {
  let valid = true;
  errors.title = form.title ? '' : 'Title is required';
  if (!form.status) {
    errors.status = 'Status is required';
    valid = false;
  } else if (!['open','in_progress','closed'].includes(form.status)) {
    errors.status = 'Invalid status';
    valid = false;
  }
  if (!form.title) valid = false;
  return valid;
};

// CRUD Methods
const onSubmit = () => {
  if (!validateForm()) return;

  if (editing.value) {
    const index = tickets.value.findIndex(t => t.id === editing.value.id);
    tickets.value[index] = { ...tickets.value[index], ...form };
    message.text = 'Ticket updated!';
    message.type = 'success';
  } else {
    const newTicket = { ...form, id: Date.now() };
    tickets.value.push(newTicket);
    message.text = 'Ticket created!';
    message.type = 'success';
  }

  localStorage.setItem('tickets', JSON.stringify(tickets.value));
  resetForm();

  setTimeout(() => (message.text = ''), 3000);
};

const handleEdit = (ticket) => {
  editing.value = ticket;
  form.title = ticket.title;
  form.status = ticket.status;
  form.description = ticket.description;
};

// Inline delete confirmation
const promptDelete = (id) => {
  deleteConfirmId.value = id;
};

const cancelDelete = () => {
  deleteConfirmId.value = null;
};

const confirmDelete = (id) => {
  tickets.value = tickets.value.filter(t => t.id !== id);
  localStorage.setItem('tickets', JSON.stringify(tickets.value));
  message.text = 'Ticket deleted!';
  message.type = 'success';
  deleteConfirmId.value = null;

  setTimeout(() => (message.text = ''), 3000);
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
