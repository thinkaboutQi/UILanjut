<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 class="text-4xl font-bold text-gray-900 mb-2">Karya Ilmiah</h1>
          <p class="text-gray-600">Jelajahi koleksi karya ilmiah dari berbagai bidang</p>
        </div>
        
        <button 
          v-if="authStore.isAuthenticated"
          @click="showUploadModal = true"
          class="btn-primary mt-4 md:mt-0"
        >
          <Plus class="h-5 w-5 mr-2 inline" />
          Unggah Karya
        </button>
      </div>
      
      <!-- Search & Filter -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <!-- Search -->
          <div class="md:col-span-2">
            <div class="relative">
              <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Cari judul, penulis, atau kata kunci..."
                class="input-field pl-10"
              />
            </div>
          </div>
          
          <!-- Category Filter -->
          <div>
            <select v-model="selectedCategory" class="input-field">
              <option value="">Semua Kategori</option>
              <option v-for="cat in karyaStore.categories" :key="cat" :value="cat">
                {{ cat }}
              </option>
            </select>
          </div>
          
          <!-- Sort -->
          <div>
            <select v-model="sortBy" class="input-field">
              <option value="newest">Terbaru</option>
              <option value="oldest">Terlama</option>
              <option value="mostViewed">Paling Banyak Dilihat</option>
              <option value="title">Judul (A-Z)</option>
            </select>
          </div>
        </div>
      </div>
      
      <!-- Results Count -->
      <div class="mb-4">
        <p class="text-gray-600">
          Ditemukan <span class="font-semibold">{{ karyaStore.filteredKarya.length }}</span> karya
        </p>
      </div>
      
      <!-- Karya List -->
      <div v-if="karyaStore.loading" class="space-y-4">
        <div v-for="i in 5" :key="i" class="animate-pulse card p-6">
          <div class="bg-gray-300 h-4 rounded w-3/4 mb-4"></div>
          <div class="bg-gray-300 h-4 rounded w-full mb-2"></div>
          <div class="bg-gray-300 h-4 rounded w-5/6"></div>
        </div>
      </div>
      
      <div v-else-if="karyaStore.filteredKarya.length === 0" class="text-center py-12">
        <FileText class="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 class="text-xl font-semibold text-gray-700 mb-2">Tidak ada karya ditemukan</h3>
        <p class="text-gray-500">Coba ubah filter pencarian Anda</p>
      </div>
      
      <div v-else class="space-y-4">
        <div 
          v-for="karya in karyaStore.filteredKarya" 
          :key="karya.id"
          class="card p-6 hover:shadow-lg transition-shadow cursor-pointer"
          @click="router.push(`/karya/${karya.id}`)"
        >
          <div class="flex items-start justify-between mb-3">
            <div class="flex-1">
              <div class="flex items-center space-x-2 mb-2">
                <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  {{ karya.category }}
                </span>
                <span class="text-xs text-gray-500">
                  {{ formatDate(karya.publishDate) }}
                </span>
              </div>
              
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                {{ karya.title }}
              </h3>
              
              <p class="text-sm text-gray-600 mb-2">
                {{ karya.authors.join(', ') }}
              </p>
              
              <p class="text-sm text-gray-700 line-clamp-2 mb-3">
                {{ karya.abstract }}
              </p>
              
              <div class="flex flex-wrap gap-2 mb-3">
                <span 
                  v-for="keyword in karya.keywords" 
                  :key="keyword"
                  class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                >
                  #{{ keyword }}
                </span>
              </div>
              
              <div class="flex items-center space-x-4 text-sm text-gray-500">
                <div class="flex items-center">
                  <Eye class="h-4 w-4 mr-1" />
                  <span>{{ karya.views }}</span>
                </div>
                <div class="flex items-center">
                  <Bookmark class="h-4 w-4 mr-1" />
                  <span>{{ karya.bookmarkedBy.length }}</span>
                </div>
              </div>
            </div>
            
            <button 
              @click.stop="karyaStore.toggleBookmark(karya.id)"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Bookmark 
                :class="[
                  'h-6 w-6',
                  isBookmarked(karya.id) ? 'fill-green-600 text-green-600' : 'text-gray-400'
                ]" 
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Search, Plus, FileText, Eye, Bookmark } from 'lucide-vue-next'
import { useKaryaStore } from '@/stores/karya'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const karyaStore = useKaryaStore()
const authStore = useAuthStore()

const searchQuery = ref('')
const selectedCategory = ref('')
const sortBy = ref('newest')
const showUploadModal = ref(false)

watch([searchQuery, selectedCategory, sortBy], () => {
  karyaStore.setFilters({
    search: searchQuery.value,
    category: selectedCategory.value,
    sortBy: sortBy.value
  })
})

const isBookmarked = (karyaId) => {
  if (!authStore.user) return false
  const karya = karyaStore.karyaList.find(k => k.id === karyaId)
  return karya?.bookmarkedBy.includes(authStore.user.id)
}

onMounted(() => {
  karyaStore.fetchKarya()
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
