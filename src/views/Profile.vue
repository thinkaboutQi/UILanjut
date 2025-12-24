<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-4xl font-bold text-gray-900 mb-8">Profil Saya</h1>
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Profile Card -->
          <div class="lg:col-span-1">
            <div class="card p-6 text-center">
              <img 
                :src="authStore.user.avatar" 
                alt="Avatar"
                class="w-32 h-32 rounded-full mx-auto mb-4"
              />
              <h2 class="text-xl font-semibold text-gray-900 mb-1">
                {{ authStore.user.name }}
              </h2>
              <p class="text-gray-600 mb-4">{{ authStore.user.institution }}</p>
              
              <span :class="[
                'inline-block px-3 py-1 rounded-full text-sm font-semibold',
                authStore.user.role === 'admin' 
                  ? 'bg-purple-100 text-purple-800' 
                  : 'bg-green-100 text-green-800'
              ]">
                {{ authStore.user.role === 'admin' ? 'Administrator' : 'User' }}
              </span>
              
              <div class="mt-6 pt-6 border-t border-gray-200">
                <button class="btn-primary w-full mb-3">
                  <Edit class="h-4 w-4 mr-2 inline" />
                  Edit Profil
                </button>
                <button @click="handleLogout" class="btn-secondary w-full">
                  <LogOut class="h-4 w-4 mr-2 inline" />
                  Logout
                </button>
              </div>
            </div>
          </div>
          
          <!-- Stats & Activities -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Stats -->
            <div class="card p-6">
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Statistik</h3>
              <div class="grid grid-cols-3 gap-4">
                <div class="text-center p-4 bg-green-50 rounded-lg">
                  <FileText class="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p class="text-2xl font-bold text-gray-900">0</p>
                  <p class="text-sm text-gray-600">Karya</p>
                </div>
                
                <div class="text-center p-4 bg-blue-50 rounded-lg">
                  <Bookmark class="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p class="text-2xl font-bold text-gray-900">{{ karyaStore.bookmarkedKarya.length }}</p>
                  <p class="text-sm text-gray-600">Bookmark</p>
                </div>
                
                <div class="text-center p-4 bg-purple-50 rounded-lg">
                  <Calendar class="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <p class="text-2xl font-bold text-gray-900">{{ eventStore.myRegistrations.length }}</p>
                  <p class="text-sm text-gray-600">Event</p>
                </div>
              </div>
            </div>
            
            <!-- Info Form -->
            <div class="card p-6">
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Informasi Pribadi</h3>
              <form class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    :value="authStore.user.name"
                    class="input-field"
                    disabled
                  />
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    :value="authStore.user.email"
                    class="input-field"
                    disabled
                  />
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Institusi
                  </label>
                  <input
                    type="text"
                    :value="authStore.user.institution"
                    class="input-field"
                    disabled
                  />
                </div>
              </form>
            </div>
            
            <!-- My Events -->
            <div class="card p-6">
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Event Saya</h3>
              
              <div v-if="eventStore.myEvents.length === 0" class="text-center py-8">
                <Calendar class="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p class="text-gray-500">Anda belum terdaftar di event apapun</p>
              </div>
              
              <div v-else class="space-y-4">
                <div 
                  v-for="event in eventStore.myEvents" 
                  :key="event.id"
                  class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  @click="router.push(`/event/${event.id}`)"
                >
                  <div class="flex items-center space-x-4">
                    <img 
                      :src="event.image" 
                      :alt="event.title"
                      class="w-20 h-20 rounded-lg object-cover"
                    />
                    <div class="flex-1">
                      <h4 class="font-semibold text-gray-900 mb-1">{{ event.title }}</h4>
                      <p class="text-sm text-gray-600 mb-1">{{ formatDate(event.date) }}</p>
                      <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                        Terdaftar
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { 
  Edit, LogOut, FileText, Bookmark, Calendar 
} from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { useKaryaStore } from '@/stores/karya'
import { useEventStore } from '@/stores/event'

const router = useRouter()
const authStore = useAuthStore()
const karyaStore = useKaryaStore()
const eventStore = useEventStore()

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}

onMounted(() => {
  karyaStore.fetchKarya()
  eventStore.fetchEvents()
})

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}
</script>
