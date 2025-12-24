import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useToast } from 'vue-toastification'

export const useAuthStore = defineStore('auth', () => {
  const toast = useToast()
  
  // State
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)
  const loading = ref(false)
  
  // Getters
  const isAuthenticated = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.role === 'admin')
  
  // Actions
  async function login(credentials) {
    loading.value = true
    try {
      // Simulasi API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock response - ganti dengan API call real
      if (credentials.email === 'admin@jelajahkarya.com' && credentials.password === 'admin123') {
        const mockUser = {
          id: '1',
          name: 'Admin Jelajah Karya',
          email: credentials.email,
          role: 'admin',
          institution: 'Jelajah Karya',
          avatar: 'https://ui-avatars.com/api/?name=Admin'
        }
        const mockToken = 'mock-jwt-token-admin'
        
        user.value = mockUser
        token.value = mockToken
        localStorage.setItem('token', mockToken)
        localStorage.setItem('user', JSON.stringify(mockUser))
        
        toast.success('Login berhasil!')
        return true
      } else if (credentials.email === 'user@example.com' && credentials.password === 'user123') {
        const mockUser = {
          id: '2',
          name: 'User Demo',
          email: credentials.email,
          role: 'user',
          institution: 'Universitas Demo',
          avatar: 'https://ui-avatars.com/api/?name=User+Demo'
        }
        const mockToken = 'mock-jwt-token-user'
        
        user.value = mockUser
        token.value = mockToken
        localStorage.setItem('token', mockToken)
        localStorage.setItem('user', JSON.stringify(mockUser))
        
        toast.success('Login berhasil!')
        return true
      } else {
        toast.error('Email atau password salah')
        return false
      }
    } catch (error) {
      toast.error('Terjadi kesalahan saat login')
      return false
    } finally {
      loading.value = false
    }
  }
  
  async function register(userData) {
    loading.value = true
    try {
      // Simulasi API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock response
      const mockUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        role: 'user',
        institution: userData.institution,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}`
      }
      const mockToken = 'mock-jwt-token-' + Date.now()
      
      user.value = mockUser
      token.value = mockToken
      localStorage.setItem('token', mockToken)
      localStorage.setItem('user', JSON.stringify(mockUser))
      
      toast.success('Registrasi berhasil!')
      return true
    } catch (error) {
      toast.error('Terjadi kesalahan saat registrasi')
      return false
    } finally {
      loading.value = false
    }
  }
  
  async function resetPassword(email) {
    loading.value = true
    try {
      // Simulasi API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast.success('Link reset password telah dikirim ke email Anda')
      return true
    } catch (error) {
      toast.error('Terjadi kesalahan saat mengirim email reset password')
      return false
    } finally {
      loading.value = false
    }
  }
  
  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    toast.success('Logout berhasil')
  }
  
  function initAuth() {
    const storedUser = localStorage.getItem('user')
    if (storedUser && token.value) {
      user.value = JSON.parse(storedUser)
    }
  }
  
  return {
    user,
    token,
    loading,
    isAuthenticated,
    isAdmin,
    login,
    register,
    resetPassword,
    logout,
    initAuth
  }
})
