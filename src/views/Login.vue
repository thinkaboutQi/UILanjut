<template>
  <div class="min-h-screen bg-gradient-to-br from-green-600 to-emerald-700 flex items-center justify-center py-12 px-4">
    <div class="max-w-md w-full">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="flex items-center justify-center space-x-2 mb-4">
          <BookOpen class="h-12 w-12 text-white" />
          <span class="text-3xl font-bold text-white">Jelajah Karya</span>
        </div>
        <p class="text-green-100">Silakan login untuk melanjutkan</p>
      </div>
      
      <!-- Login Card -->
      <div class="bg-white rounded-lg shadow-xl p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Login</h2>
        
        <form @submit.prevent="handleLogin">
          <div class="space-y-4">
            <!-- Email -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email"
                v-model="formData.email"
                type="email"
                required
                class="input-field"
                placeholder="nama@email.com"
              />
            </div>
            
            <!-- Password -->
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                v-model="formData.password"
                type="password"
                required
                class="input-field"
                placeholder="••••••••"
              />
            </div>
            
            <!-- Remember & Forgot -->
            <div class="flex items-center justify-between">
              <label class="flex items-center">
                <input type="checkbox" class="rounded text-green-600 focus:ring-green-500" />
                <span class="ml-2 text-sm text-gray-600">Ingat saya</span>
              </label>
              <router-link to="/reset-password" class="text-sm text-green-600 hover:text-green-700">
                Lupa password?
              </router-link>
            </div>
            
            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="authStore.loading"
              class="btn-primary w-full"
            >
              <span v-if="!authStore.loading">Login</span>
              <span v-else class="flex items-center justify-center">
                <svg class="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Loading...
              </span>
            </button>
          </div>
        </form>
        
        <!-- Divider -->
        <div class="mt-6">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-300"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-gray-500">Atau</span>
            </div>
          </div>
        </div>
        
        <!-- Register Link -->
        <div class="mt-6 text-center">
          <p class="text-sm text-gray-600">
            Belum punya akun?
            <router-link to="/register" class="text-green-600 hover:text-green-700 font-medium">
              Daftar sekarang
            </router-link>
          </p>
        </div>
        
        <!-- Demo Accounts Info -->
        <div class="mt-6 p-4 bg-blue-50 rounded-lg">
          <p class="text-xs font-semibold text-blue-800 mb-2">Demo Accounts:</p>
          <div class="text-xs text-blue-700 space-y-1">
            <p><strong>Admin:</strong> admin@jelajahkarya.com / admin123</p>
            <p><strong>User:</strong> user@example.com / user123</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { BookOpen } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const formData = reactive({
  email: '',
  password: ''
})

const handleLogin = async () => {
  const success = await authStore.login(formData)
  if (success) {
    const redirectPath = route.query.redirect || '/'
    router.push(redirectPath)
  }
}
</script>
