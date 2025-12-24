<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4">
      <div v-if="eventStore.loading" class="animate-pulse">
        <div class="bg-gray-300 h-64 rounded-lg mb-8"></div>
        <div class="bg-gray-300 h-8 rounded w-3/4 mb-4"></div>
        <div class="bg-gray-300 h-4 rounded w-full mb-2"></div>
        <div class="bg-gray-300 h-4 rounded w-5/6"></div>
      </div>
      
      <div v-else-if="event" class="max-w-4xl mx-auto">
        <!-- Back Button -->
        <button 
          @click="router.back()"
          class="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft class="h-5 w-5 mr-2" />
          Kembali
        </button>
        
        <!-- Event Image -->
        <div class="rounded-lg overflow-hidden mb-8">
          <img 
            :src="event.image" 
            :alt="event.title"
            class="w-full h-96 object-cover"
          />
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Main Content -->
          <div class="lg:col-span-2">
            <div class="bg-white rounded-lg shadow-md p-8">
              <!-- Event Type & Status -->
              <div class="flex items-center space-x-2 mb-4">
                <span :class="typeBadgeClass">{{ typeLabel }}</span>
                <span :class="statusBadgeClass">{{ statusLabel }}</span>
              </div>
              
              <h1 class="text-3xl font-bold text-gray-900 mb-6">
                {{ event.title }}
              </h1>
              
              <div class="prose max-w-none mb-8">
                <p class="text-gray-700 leading-relaxed">
                  {{ event.description }}
                </p>
              </div>
              
              <!-- Event Details -->
              <div class="border-t border-gray-200 pt-6 space-y-4">
                <div class="flex items-start">
                  <Calendar class="h-6 w-6 text-green-600 mr-3 mt-1" />
                  <div>
                    <p class="font-semibold text-gray-900">Tanggal & Waktu</p>
                    <p class="text-gray-600">{{ formatFullDate(event.date) }}</p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <MapPin class="h-6 w-6 text-green-600 mr-3 mt-1" />
                  <div>
                    <p class="font-semibold text-gray-900">Lokasi</p>
                    <p class="text-gray-600">{{ event.location }}</p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <Building class="h-6 w-6 text-green-600 mr-3 mt-1" />
                  <div>
                    <p class="font-semibold text-gray-900">Penyelenggara</p>
                    <p class="text-gray-600">{{ event.organizer }}</p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <Users class="h-6 w-6 text-green-600 mr-3 mt-1" />
                  <div>
                    <p class="font-semibold text-gray-900">Kapasitas</p>
                    <p class="text-gray-600">{{ event.registered }} / {{ event.capacity }} peserta</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Sidebar -->
          <div class="lg:col-span-1">
            <div class="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h3 class="font-semibold text-gray-900 mb-4">Informasi Pendaftaran</h3>
              
              <!-- Capacity Progress -->
              <div class="mb-6">
                <div class="flex justify-between text-sm mb-2">
                  <span class="text-gray-600">Kuota Tersisa</span>
                  <span class="font-semibold text-gray-900">
                    {{ event.capacity - event.registered }} dari {{ event.capacity }}
                  </span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    :class="progressBarClass"
                    :style="{ width: `${progressPercentage}%` }"
                    class="h-3 rounded-full transition-all duration-300"
                  ></div>
                </div>
              </div>
              
              <!-- Registration Button -->
              <template v-if="authStore.isAuthenticated">
                <button
                  v-if="!eventStore.isRegistered(event.id)"
                  @click="handleRegister"
                  :disabled="event.status === 'full' || event.status === 'closed' || eventStore.loading"
                  class="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <UserPlus class="h-5 w-5 inline mr-2" />
                  {{ event.status === 'full' ? 'Event Penuh' : 'Daftar Sekarang' }}
                </button>
                
                <button
                  v-else
                  @click="handleUnregister"
                  :disabled="eventStore.loading"
                  class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors w-full"
                >
                  <UserMinus class="h-5 w-5 inline mr-2" />
                  Batalkan Pendaftaran
                </button>
              </template>
              
              <router-link
                v-else
                to="/login"
                class="btn-primary w-full text-center inline-block"
              >
                Login untuk Mendaftar
              </router-link>
              
              <!-- Share Buttons -->
              <div class="mt-6 pt-6 border-t border-gray-200">
                <p class="text-sm font-semibold text-gray-900 mb-3">Bagikan Event</p>
                <div class="flex space-x-2">
                  <button class="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm">
                    Facebook
                  </button>
                  <button class="flex-1 bg-sky-500 hover:bg-sky-600 text-white px-3 py-2 rounded text-sm">
                    Twitter
                  </button>
                  <button class="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm">
                    WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="text-center py-12">
        <AlertCircle class="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h3 class="text-xl font-semibold text-gray-700 mb-2">Event tidak ditemukan</h3>
        <router-link to="/event" class="text-green-600 hover:text-green-700">
          Kembali ke halaman event
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { 
  ArrowLeft, Calendar, MapPin, Building, Users, UserPlus, UserMinus, AlertCircle 
} from 'lucide-vue-next'
import { useEventStore } from '@/stores/event'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const eventStore = useEventStore()
const authStore = useAuthStore()

const event = ref(null)

const typeLabels = {
  seminar: 'Seminar',
  workshop: 'Workshop',
  konferensi: 'Konferensi',
  webinar: 'Webinar',
  hackathon: 'Hackathon'
}

const typeLabel = computed(() => event.value ? typeLabels[event.value.type] : '')

const typeBadgeClass = computed(() => {
  if (!event.value) return ''
  const baseClass = 'px-3 py-1 rounded-full text-sm font-semibold '
  const typeClasses = {
    seminar: 'bg-blue-100 text-blue-800',
    workshop: 'bg-purple-100 text-purple-800',
    konferensi: 'bg-indigo-100 text-indigo-800',
    webinar: 'bg-cyan-100 text-cyan-800',
    hackathon: 'bg-orange-100 text-orange-800'
  }
  return baseClass + (typeClasses[event.value.type] || 'bg-gray-100 text-gray-800')
})

const statusLabel = computed(() => {
  if (!event.value) return ''
  const labels = {
    open: 'Dibuka',
    closed: 'Ditutup',
    full: 'Penuh'
  }
  return labels[event.value.status]
})

const statusBadgeClass = computed(() => {
  if (!event.value) return ''
  const baseClass = 'px-3 py-1 rounded-full text-sm font-semibold '
  const statusClasses = {
    open: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
    full: 'bg-red-100 text-red-800'
  }
  return baseClass + (statusClasses[event.value.status] || 'bg-gray-100 text-gray-800')
})

const progressPercentage = computed(() => {
  if (!event.value) return 0
  return Math.min((event.value.registered / event.value.capacity) * 100, 100)
})

const progressBarClass = computed(() => {
  const percentage = progressPercentage.value
  if (percentage >= 90) return 'bg-red-600'
  if (percentage >= 70) return 'bg-yellow-500'
  return 'bg-green-600'
})

const handleRegister = async () => {
  const success = await eventStore.registerEvent(event.value.id)
  if (success) {
    // Refresh event data
    event.value = await eventStore.fetchEventById(route.params.id)
  }
}

const handleUnregister = async () => {
  const success = await eventStore.unregisterEvent(event.value.id)
  if (success) {
    // Refresh event data
    event.value = await eventStore.fetchEventById(route.params.id)
  }
}

const formatFullDate = (date) => {
  return new Date(date).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

onMounted(async () => {
  event.value = await eventStore.fetchEventById(route.params.id)
})
</script>
