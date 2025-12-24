<template>
  <div class="min-h-screen bg-gradient-to-br from-green-600 to-emerald-700 flex items-center justify-center py-12 px-4">
    <div class="max-w-md w-full">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="flex items-center justify-center space-x-2 mb-4">
          <BookOpen class="h-12 w-12 text-white" />
          <span class="text-3xl font-bold text-white">Jelajah Karya</span>
        </div>
        <p class="text-green-100">Reset password Anda</p>
      </div>
      
      <!-- Reset Password Card -->
      <div class="bg-white rounded-lg shadow-xl p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-2">Lupa Password?</h2>
        <p class="text-gray-600 mb-6">
          Masukkan email Anda dan kami akan mengirimkan link untuk reset password.
        </p>
        
        <form @submit.prevent="handleResetPassword">
          <div class="space-y-4">
            <!-- Email -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email"
                v-model="email"
                type="email"
                required
                class="input-field"
                placeholder="nama@email.com"
              />
            </div>
            
            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="authStore.loading"
              class="btn-primary w-full"
            >
              <span v-if="!authStore.loading">Kirim Link Reset</span>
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
        
        <!-- Back to Login -->
        <div class="mt-6 text-center">
          <router-link to="/login" class="flex items-center justify-center text-green-600 hover:text-green-700">
            <ArrowLeft class="h-4 w-4 mr-1" />
            Kembali ke Login
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { BookOpen, ArrowLeft } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const email = ref('')

const handleResetPassword = async () => {
  const success = await authStore.resetPassword(email.value)
  if (success) {
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  }
}
</script>
