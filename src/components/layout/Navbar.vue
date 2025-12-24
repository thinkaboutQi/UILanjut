<template>
  <nav class="bg-white shadow-md sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2">
          <BookOpen class="h-8 w-8 text-green-600" />
          <span class="text-xl font-bold text-green-600">Jelajah Karya</span>
        </router-link>
        
        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-6">
          <router-link 
            to="/" 
            class="nav-link"
            :class="{ 'active': $route.name === 'Home' }"
          >
            <Home class="h-4 w-4" />
            <span>Beranda</span>
          </router-link>
          
          <router-link 
            to="/karya" 
            class="nav-link"
            :class="{ 'active': $route.name === 'Karya' || $route.name === 'KaryaDetail' }"
          >
            <FileText class="h-4 w-4" />
            <span>Karya Ilmiah</span>
          </router-link>
          
          <router-link 
            to="/event" 
            class="nav-link"
            :class="{ 'active': $route.name === 'Event' || $route.name === 'EventDetail' }"
          >
            <Calendar class="h-4 w-4" />
            <span>Event</span>
          </router-link>
          
          <template v-if="authStore.isAuthenticated">
            <router-link 
              to="/bookmark" 
              class="nav-link"
              :class="{ 'active': $route.name === 'Bookmark' }"
            >
              <Bookmark class="h-4 w-4" />
              <span>Bookmark</span>
            </router-link>
            
            <!-- Notification Bell -->
            <NotificationBell />
            
            <!-- User Menu -->
            <Menu as="div" class="relative">
              <MenuButton class="flex items-center space-x-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
                <img 
                  :src="authStore.user.avatar" 
                  alt="Avatar" 
                  class="h-8 w-8 rounded-full"
                />
                <ChevronDown class="h-4 w-4 text-gray-600" />
              </MenuButton>
              
              <transition
                enter-active-class="transition duration-100 ease-out"
                enter-from-class="transform scale-95 opacity-0"
                enter-to-class="transform scale-100 opacity-100"
                leave-active-class="transition duration-75 ease-in"
                leave-from-class="transform scale-100 opacity-100"
                leave-to-class="transform scale-95 opacity-0"
              >
                <MenuItems class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
                  <MenuItem v-slot="{ active }">
                    <router-link
                      to="/profile"
                      :class="[active ? 'bg-gray-100' : '', 'flex items-center space-x-2 px-4 py-2 text-gray-700']"
                    >
                      <User class="h-4 w-4" />
                      <span>Profil</span>
                    </router-link>
                  </MenuItem>
                  
                  <MenuItem v-if="authStore.isAdmin" v-slot="{ active }">
                    <router-link
                      to="/admin"
                      :class="[active ? 'bg-gray-100' : '', 'flex items-center space-x-2 px-4 py-2 text-gray-700']"
                    >
                      <Settings class="h-4 w-4" />
                      <span>Admin Panel</span>
                    </router-link>
                  </MenuItem>
                  
                  <hr class="my-1" />
                  
                  <MenuItem v-slot="{ active }">
                    <button
                      @click="handleLogout"
                      :class="[active ? 'bg-gray-100' : '', 'flex items-center space-x-2 px-4 py-2 text-red-600 w-full text-left']"
                    >
                      <LogOut class="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </MenuItem>
                </MenuItems>
              </transition>
            </Menu>
          </template>
          
          <template v-else>
            <router-link to="/login" class="btn-secondary">
              Login
            </router-link>
            <router-link to="/register" class="btn-primary">
              Register
            </router-link>
          </template>
        </div>
        
        <!-- Mobile Menu Button -->
        <button 
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden p-2 rounded-lg hover:bg-gray-100"
        >
          <Menu class="h-6 w-6" v-if="!mobileMenuOpen" />
          <X class="h-6 w-6" v-else />
        </button>
      </div>
      
      <!-- Mobile Navigation -->
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="transform -translate-y-2 opacity-0"
        enter-to-class="transform translate-y-0 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="transform translate-y-0 opacity-100"
        leave-to-class="transform -translate-y-2 opacity-0"
      >
        <div v-if="mobileMenuOpen" class="md:hidden pb-4 space-y-2">
          <router-link to="/" class="mobile-nav-link" @click="mobileMenuOpen = false">
            <Home class="h-5 w-5" />
            <span>Beranda</span>
          </router-link>
          
          <router-link to="/karya" class="mobile-nav-link" @click="mobileMenuOpen = false">
            <FileText class="h-5 w-5" />
            <span>Karya Ilmiah</span>
          </router-link>
          
          <router-link to="/event" class="mobile-nav-link" @click="mobileMenuOpen = false">
            <Calendar class="h-5 w-5" />
            <span>Event</span>
          </router-link>
          
          <template v-if="authStore.isAuthenticated">
            <router-link to="/bookmark" class="mobile-nav-link" @click="mobileMenuOpen = false">
              <Bookmark class="h-5 w-5" />
              <span>Bookmark</span>
            </router-link>
            
            <router-link to="/profile" class="mobile-nav-link" @click="mobileMenuOpen = false">
              <User class="h-5 w-5" />
              <span>Profil</span>
            </router-link>
            
            <router-link v-if="authStore.isAdmin" to="/admin" class="mobile-nav-link" @click="mobileMenuOpen = false">
              <Settings class="h-5 w-5" />
              <span>Admin Panel</span>
            </router-link>
            
            <button @click="handleLogout" class="mobile-nav-link text-red-600">
              <LogOut class="h-5 w-5" />
              <span>Logout</span>
            </button>
          </template>
          
          <template v-else>
            <router-link to="/login" class="mobile-nav-link" @click="mobileMenuOpen = false">
              <LogIn class="h-5 w-5" />
              <span>Login</span>
            </router-link>
            
            <router-link to="/register" class="mobile-nav-link" @click="mobileMenuOpen = false">
              <UserPlus class="h-5 w-5" />
              <span>Register</span>
            </router-link>
          </template>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Menu as MenuIcon, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import { 
  BookOpen, Home, FileText, Calendar, Bookmark, User, 
  Settings, LogOut, ChevronDown, Menu, X, LogIn, UserPlus 
} from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import NotificationBell from '@/components/notification/NotificationBell.vue'

const router = useRouter()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const handleLogout = () => {
  authStore.logout()
  mobileMenuOpen.value = false
  router.push('/')
}
</script>

<style scoped>
.nav-link {
  @apply flex items-center space-x-1 px-3 py-2 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors;
}

.nav-link.active {
  @apply bg-green-50 text-green-600 font-medium;
}

.mobile-nav-link {
  @apply flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors w-full;
}
</style>
