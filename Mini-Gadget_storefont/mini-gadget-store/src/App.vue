<script setup>
import Navbar from './components/Navbar.vue'
</script>

<template>
  <div class="min-h-screen">
    <Navbar />
    <RouterView />

    <footer class="bg-[#101827] text-gray-400 text-center py-8 text-sm">
      © 2026 GadgetLab. Built with Vue 3.
    </footer>
  </div>
</template>