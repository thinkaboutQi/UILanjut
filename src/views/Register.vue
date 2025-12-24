<template>
  <div class="min-h-screen bg-gradient-to-br from-green-600 to-emerald-700 flex items-center justify-center py-12 px-4">
    <div class="max-w-md w-full">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="flex items-center justify-center space-x-2 mb-4">
          <BookOpen class="h-12 w-12 text-white" />
          <span class="text-3xl font-bold text-white">Jelajah Karya</span>
        </div>
        <p class="text-green-100">Buat akun untuk memulai</p>
      </div>
      
      <!-- Register Card -->
      <div class="bg-white rounded-lg shadow-xl p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Register</h2>
        
        <form @submit.prevent="handleRegister">
          <div class="space-y-4">
            <!-- Nama -->
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
                Nama Lengkap
              </label>
              <input
                id="name"
                v-model="formData.name"
                type="text"
                required
                class="input-field"
                placeholder="John Doe"
              />
            </div>
            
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
            
            <!-- Institution -->
            <div>
              <label for="institution" class="block text-sm font-medium text-gray-700 mb-1">
                Institusi
              </label>
              <input
                id="institution"
                v-model="formData.institution"
                type="text"
                required
                class="input-field"
                placeholder="Universitas Indonesia"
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
                minlength="6"
                class="input-field"
                placeholder="••••••••"
              />
            </div>
            
            <!-- Confirm Password -->
            <div>
              <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-1">
                Konfirmasi Password
              </label>
              <input
                id="confirmPassword"
                v-model="formData.confirmPassword"
                type="password"
                required
                minlength="6"
                class="input-field"
                placeholder="••••••••"
              />
            </div>
            
            <!-- Terms -->
            <div>
              <label class="flex items-start">
                <input 
                  v-model="formData.agreeTerms"
                  type="checkbox" 
                  required
                  class="mt-1 rounded text-green-600 focus:ring-green-500" 
                />
                <span class="ml-2 text-sm text-gray-600">
                  Saya setuju dengan <a href="#" class="text-green-600 hover:text-green-700">Syarat & Ketentuan</a> dan <a href="#" class="text-green-600 hover:text-green-700">Kebijakan Privasi</a>
                </span>
              </label>
            </div>
            
            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="authStore.loading || !isFormValid"
              class="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="!authStore.loading">Daftar</span>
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
        
        <!-- Login Link -->
        <div class="mt-6 text-center">
          <p class="text-sm text-gray-600">
            Sudah punya akun?
            <router-link to="/login" class="text-green-600 hover:text-green-700 font-medium">
              Login di sini
            </router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { BookOpen } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { useToast } from 'vue-toastification'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToast()

const formData = reactive({
  name: '',
  email: '',
  institution: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false
})

const isFormValid = computed(() => {
  return formData.password === formData.confirmPassword && formData.agreeTerms
})

const handleRegister = async () => {
  if (formData.password !== formData.confirmPassword) {
    toast.error('Password tidak cocok')
    return
  }
  
  const success = await authStore.register({
    name: formData.name,
    email: formData.email,
    institution: formData.institution,
    password: formData.password
  })
  
  if (success) {
    router.push('/')
  }
}
</script>
