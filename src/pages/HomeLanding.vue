<template>
  <section class="hero relative bg-gradient-to-b from-blue-400 to-blue-200 text-white py-20 overflow-hidden">
    <div class="max-w-[1440px] mx-auto px-6 relative z-10 text-center md:text-left">
      <h1 class="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
        Ticket Management App
      </h1>
      <p class="text-lg md:text-2xl mb-6 drop-shadow-sm">
        Track, manage, and resolve your tickets seamlessly.
      </p>
      <div class="flex flex-col md:flex-row justify-center md:justify-start space-y-4 md:space-y-0 md:space-x-4">
        <router-link to="/auth/login" class="bg-white text-blue-600 px-6 py-2 rounded shadow hover:shadow-lg transition">
          Login
        </router-link>
        <router-link to="/auth/signup" class="bg-blue-800 text-white px-6 py-2 rounded shadow hover:shadow-lg transition">
          Get Started
        </router-link>
      </div>
    </div>

    <!-- Decorative Circles -->
    <div class="absolute top-10 right-10 w-32 h-32 bg-white opacity-30 rounded-full z-0 hidden sm:block"></div>
    <div class="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-20 rounded-full z-0 hidden md:block"></div>

    <!-- Wavy SVG -->
    <svg class="absolute bottom-0 left-0 w-full z-0" viewBox="0 0 1440 320">
      <path fill="#ffffff" fill-opacity="1" 
        d="M0,224L48,192C96,160,192,96,288,101.3C384,107,480,181,576,213.3C672,245,768,235,864,213.3C960,192,1056,160,1152,160C1248,160,1344,192,1392,208L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
      </path>
    </svg>
  </section>

  <!-- Features Section -->
  <section class="max-w-[1440px] mx-auto p-6 grid md:grid-cols-3 gap-6 mt-10">
    <div class="card bg-white p-4 rounded shadow">
      <h3 class="font-bold mb-2">Feature One</h3>
      <p>Manage your tickets effortlessly with our intuitive interface.</p>
    </div>
    <div class="card bg-white p-4 rounded shadow">
      <h3 class="font-bold mb-2">Feature Two</h3>
      <p>Track ticket status in real-time and stay updated.</p>
    </div>
    <div class="card bg-white p-4 rounded shadow">
      <h3 class="font-bold mb-2">Feature Three</h3>
      <p>Create, edit, and resolve tickets quickly with full CRUD support.</p>
    </div>
  </section>

  <Footer />
</template>



<style scoped>
.card {
  transition: transform 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
}
</style>
