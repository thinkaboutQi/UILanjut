<template>
  <div id="app" class="min-h-screen flex flex-col">
    <Navbar v-if="showNavbar" />
    <main class="flex-1">
      <RouterView />
    </main>
    <Footer v-if="showFooter" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'

const route = useRoute()

// Hide navbar and footer on auth pages
const showNavbar = computed(() => {
  const authRoutes = ['Login', 'Register', 'ResetPassword']
  return !authRoutes.includes(route.name)
})

const showFooter = computed(() => {
  const authRoutes = ['Login', 'Register', 'ResetPassword']
  return !authRoutes.includes(route.name)
})
</script>
