<template>
  <AppNavBar />
  <router-view />
  <AppFooter />
</template>

<script setup>
import AppNavBar from './components/AppNavBar.vue';
import AppFooter from './components/AppFooter.vue';
</script>
