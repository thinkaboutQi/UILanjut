<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-green-600 to-emerald-700 text-white py-20">
      <div class="container mx-auto px-4">
        <div class="max-w-3xl">
          <h1 class="text-5xl font-bold mb-6">
            Selamat Datang di Jelajah Karya
          </h1>
          <p class="text-xl mb-8 text-green-100">
            Platform online untuk mempublikasikan dan mencari karya ilmiah serta informasi event akademik di Indonesia.
          </p>
          <div class="flex flex-wrap gap-4">
            <router-link to="/karya" class="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Jelajahi Karya
            </router-link>
            <router-link to="/event" class="bg-green-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-800 transition-colors border-2 border-white">
              Lihat Event
            </router-link>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Features Section -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-12 text-gray-900">Fitur Unggulan</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center p-6">
            <div class="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <FileText class="h-10 w-10 text-green-600" />
            </div>
            <h3 class="text-xl font-semibold mb-2">Karya Ilmiah</h3>
            <p class="text-gray-600">
              Publikasikan dan cari berbagai karya ilmiah dari berbagai bidang dan institusi.
            </p>
          </div>
          
          <div class="text-center p-6">
            <div class="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <Calendar class="h-10 w-10 text-green-600" />
            </div>
            <h3 class="text-xl font-semibold mb-2">Event Akademik</h3>
            <p class="text-gray-600">
              Temukan dan daftar event akademik seperti seminar, workshop, dan konferensi.
            </p>
          </div>
          
          <div class="text-center p-6">
            <div class="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <Bookmark class="h-10 w-10 text-green-600" />
            </div>
            <h3 class="text-xl font-semibold mb-2">Bookmark & Notifikasi</h3>
            <p class="text-gray-600">
              Simpan karya favorit dan dapatkan notifikasi untuk event mendatang.
            </p>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Recent Karya Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-center mb-8">
          <h2 class="text-3xl font-bold text-gray-900">Karya Terbaru</h2>
          <router-link to="/karya" class="text-green-600 hover:text-green-700 font-medium flex items-center">
            Lihat Semua
            <ArrowRight class="h-5 w-5 ml-1" />
          </router-link>
        </div>
        
        <div v-if="karyaStore.loading" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="i in 3" :key="i" class="animate-pulse card p-6">
            <div class="bg-gray-300 h-4 rounded w-3/4 mb-4"></div>
            <div class="bg-gray-300 h-4 rounded w-full mb-2"></div>
            <div class="bg-gray-300 h-4 rounded w-5/6"></div>
          </div>
        </div>
        
        <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            v-for="karya in recentKarya" 
            :key="karya.id"
            class="card p-6 hover:shadow-lg transition-shadow cursor-pointer"
            @click="$router.push(`/karya/${karya.id}`)"
          >
            <div class="flex items-start justify-between mb-3">
              <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                {{ karya.category }}
              </span>
              <span class="text-xs text-gray-500">
                {{ formatDate(karya.publishDate) }}
              </span>
            </div>
            <h3 class="font-semibold text-gray-900 mb-2 line-clamp-2">
              {{ karya.title }}
            </h3>
            <p class="text-sm text-gray-600 mb-3">
              {{ karya.authors.join(', ') }}
            </p>
            <div class="flex items-center text-xs text-gray-500">
              <Eye class="h-4 w-4 mr-1" />
              <span>{{ karya.views }} views</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Upcoming Events Section -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-center mb-8">
          <h2 class="text-3xl font-bold text-gray-900">Event Mendatang</h2>
          <router-link to="/event" class="text-green-600 hover:text-green-700 font-medium flex items-center">
            Lihat Semua
            <ArrowRight class="h-5 w-5 ml-1" />
          </router-link>
        </div>
        
        <EventList :events="upcomingEvents.slice(0, 3)" :loading="eventStore.loading" />
      </div>
    </section>
    
    <!-- CTA Section -->
    <section class="py-16 bg-green-600 text-white">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold mb-4">Mulai Berkontribusi Hari Ini</h2>
        <p class="text-xl mb-8 text-green-100 max-w-2xl mx-auto">
          Bergabunglah dengan komunitas akademik kami dan bagikan karya ilmiah Anda.
        </p>
        <router-link 
          v-if="!authStore.isAuthenticated"
          to="/register" 
          class="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
        >
          Daftar Sekarang
        </router-link>
        <router-link 
          v-else
          to="/karya" 
          class="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
        >
          Unggah Karya
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { FileText, Calendar, Bookmark, ArrowRight, Eye } from 'lucide-vue-next'
import { useKaryaStore } from '@/stores/karya'
import { useEventStore } from '@/stores/event'
import { useAuthStore } from '@/stores/auth'
import EventList from '@/components/event/EventList.vue'

const karyaStore = useKaryaStore()
const eventStore = useEventStore()
const authStore = useAuthStore()

const recentKarya = computed(() => {
  return karyaStore.karyaList.slice(0, 3)
})

const upcomingEvents = computed(() => {
  return eventStore.upcomingEvents
})

onMounted(() => {
  karyaStore.fetchKarya()
  eventStore.fetchEvents()
})

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
