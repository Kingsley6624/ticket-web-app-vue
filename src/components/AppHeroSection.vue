<template>
  <div>
    <AppNavBar />
    <HeroSection />

    <!-- Features Section -->
    <section class="max-w-[1440px] mx-auto p-6 grid md:grid-cols-3 gap-6 mt-10">
      <div class="card bg-white p-4 rounded shadow hover:shadow-lg transition">
        <h3 class="font-bold mb-2">Feature One</h3>
        <p>Manage your tickets effortlessly with our intuitive interface.</p>
      </div>
      <div class="card bg-white p-4 rounded shadow hover:shadow-lg transition">
        <h3 class="font-bold mb-2">Feature Two</h3>
        <p>Track ticket status in real-time and stay updated.</p>
      </div>
      <div class="card bg-white p-4 rounded shadow hover:shadow-lg transition">
        <h3 class="font-bold mb-2">Feature Three</h3>
        <p>Create, edit, and resolve tickets quickly with full CRUD support.</p>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup>
import AppNavBar from '../components/AppNavBar.vue';
import HeroSection from '../components/HeroSection.vue';
import AppFooter from '../components/AppFooter.vue';
</script>

<style scoped>
.card {
  transition: transform 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
}
</style>
