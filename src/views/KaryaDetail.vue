<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4">
      <div v-if="karyaStore.loading" class="max-w-4xl mx-auto animate-pulse">
        <div class="bg-gray-300 h-8 rounded w-3/4 mb-8"></div>
        <div class="bg-white rounded-lg p-8">
          <div class="bg-gray-300 h-6 rounded w-1/2 mb-4"></div>
          <div class="bg-gray-300 h-4 rounded w-full mb-2"></div>
          <div class="bg-gray-300 h-4 rounded w-5/6"></div>
        </div>
      </div>
      
      <div v-else-if="karya" class="max-w-4xl mx-auto">
        <!-- Back Button -->
        <button 
          @click="router.back()"
          class="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft class="h-5 w-5 mr-2" />
          Kembali
        </button>
        
        <div class="bg-white rounded-lg shadow-md p-8">
          <!-- Header -->
          <div class="flex items-start justify-between mb-6">
            <div class="flex-1">
              <div class="flex items-center space-x-2 mb-3">
                <span class="text-sm bg-green-100 text-green-800 px-3 py-1 rounded">
                  {{ karya.category }}
                </span>
                <span class="text-sm text-gray-500">
                  {{ formatDate(karya.publishDate) }}
                </span>
              </div>
              
              <h1 class="text-3xl font-bold text-gray-900 mb-4">
                {{ karya.title }}
              </h1>
              
              <div class="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                <div class="flex items-center">
                  <Eye class="h-4 w-4 mr-1" />
                  <span>{{ karya.views }} views</span>
                </div>
                <div class="flex items-center">
                  <Bookmark class="h-4 w-4 mr-1" />
                  <span>{{ karya.bookmarkedBy.length }} bookmarks</span>
                </div>
              </div>
            </div>
            
            <button 
              @click="karyaStore.toggleBookmark(karya.id)"
              class="p-3 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Bookmark 
                :class="[
                  'h-7 w-7',
                  isBookmarked ? 'fill-green-600 text-green-600' : 'text-gray-400'
                ]" 
              />
            </button>
          </div>
          
          <!-- Authors -->
          <div class="mb-6">
            <h3 class="text-sm font-semibold text-gray-900 mb-2">Penulis</h3>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="author in karya.authors" 
                :key="author"
                class="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm"
              >
                {{ author }}
              </span>
            </div>
          </div>
          
          <!-- Abstract -->
          <div class="mb-6">
            <h3 class="text-sm font-semibold text-gray-900 mb-2">Abstrak</h3>
            <p class="text-gray-700 leading-relaxed">
              {{ karya.abstract }}
            </p>
          </div>
          
          <!-- Keywords -->
          <div class="mb-8">
            <h3 class="text-sm font-semibold text-gray-900 mb-2">Kata Kunci</h3>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="keyword in karya.keywords" 
                :key="keyword"
                class="bg-green-100 text-green-800 px-3 py-1 rounded-lg text-sm"
              >
                #{{ keyword }}
              </span>
            </div>
          </div>
          
          <!-- Download Button -->
          <div class="border-t border-gray-200 pt-6">
            <button class="btn-primary">
              <Download class="h-5 w-5 mr-2 inline" />
              Download PDF
            </button>
          </div>
        </div>
        
        <!-- Related Works -->
        <div class="mt-8">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Karya Terkait</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div 
              v-for="relatedKarya in relatedWorks" 
              :key="relatedKarya.id"
              class="card p-6 hover:shadow-lg transition-shadow cursor-pointer"
              @click="router.push(`/karya/${relatedKarya.id}`)"
            >
              <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                {{ relatedKarya.category }}
              </span>
              <h3 class="font-semibold text-gray-900 mt-3 mb-2 line-clamp-2">
                {{ relatedKarya.title }}
              </h3>
              <p class="text-sm text-gray-600">
                {{ relatedKarya.authors.join(', ') }}
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="text-center py-12">
        <AlertCircle class="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h3 class="text-xl font-semibold text-gray-700 mb-2">Karya tidak ditemukan</h3>
        <router-link to="/karya" class="text-green-600 hover:text-green-700">
          Kembali ke halaman karya
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ArrowLeft, Eye, Bookmark, Download, AlertCircle } from 'lucide-vue-next'
import { useKaryaStore } from '@/stores/karya'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const karyaStore = useKaryaStore()
const authStore = useAuthStore()

const karya = ref(null)

const isBookmarked = computed(() => {
  if (!authStore.user || !karya.value) return false
  return karya.value.bookmarkedBy.includes(authStore.user.id)
})

const relatedWorks = computed(() => {
  if (!karya.value) return []
  return karyaStore.karyaList
    .filter(k => 
      k.id !== karya.value.id && 
      k.category === karya.value.category
    )
    .slice(0, 4)
})

onMounted(async () => {
  karya.value = await karyaStore.fetchKaryaById(route.params.id)
})

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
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
