<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4">
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-2">Bookmark Saya</h1>
        <p class="text-gray-600">Karya ilmiah yang telah Anda bookmark</p>
      </div>
      
      <div v-if="karyaStore.loading" class="space-y-4">
        <div v-for="i in 3" :key="i" class="animate-pulse card p-6">
          <div class="bg-gray-300 h-4 rounded w-3/4 mb-4"></div>
          <div class="bg-gray-300 h-4 rounded w-full mb-2"></div>
          <div class="bg-gray-300 h-4 rounded w-5/6"></div>
        </div>
      </div>
      
      <div v-else-if="karyaStore.bookmarkedKarya.length === 0" class="text-center py-12">
        <BookmarkIcon class="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 class="text-xl font-semibold text-gray-700 mb-2">Belum ada bookmark</h3>
        <p class="text-gray-500 mb-6">Anda belum membookmark karya apapun</p>
        <router-link to="/karya" class="btn-primary inline-block">
          Jelajahi Karya
        </router-link>
      </div>
      
      <div v-else class="space-y-4">
        <div 
          v-for="karya in karyaStore.bookmarkedKarya" 
          :key="karya.id"
          class="card p-6 hover:shadow-lg transition-shadow"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1 cursor-pointer" @click="router.push(`/karya/${karya.id}`)">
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
              
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="keyword in karya.keywords" 
                  :key="keyword"
                  class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                >
                  #{{ keyword }}
                </span>
              </div>
            </div>
            
            <button 
              @click="karyaStore.toggleBookmark(karya.id)"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors ml-4"
            >
              <BookmarkIcon class="h-6 w-6 fill-green-600 text-green-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Bookmark as BookmarkIcon } from 'lucide-vue-next'
import { useKaryaStore } from '@/stores/karya'

const router = useRouter()
const karyaStore = useKaryaStore()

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
