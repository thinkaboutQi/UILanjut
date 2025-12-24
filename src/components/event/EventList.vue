<template>
  <div>
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 6" :key="i" class="animate-pulse">
        <div class="card">
          <div class="bg-gray-300 h-48"></div>
          <div class="p-6 space-y-3">
            <div class="bg-gray-300 h-4 rounded w-3/4"></div>
            <div class="bg-gray-300 h-4 rounded w-full"></div>
            <div class="bg-gray-300 h-4 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else-if="events.length === 0" class="text-center py-12">
      <Calendar class="h-16 w-16 text-gray-400 mx-auto mb-4" />
      <h3 class="text-xl font-semibold text-gray-700 mb-2">Tidak ada event</h3>
      <p class="text-gray-500">Belum ada event yang tersedia saat ini.</p>
    </div>
    
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <EventCard 
        v-for="event in events" 
        :key="event.id" 
        :event="event" 
      />
    </div>
  </div>
</template>

<script setup>
import { Calendar } from 'lucide-vue-next'
import EventCard from './EventCard.vue'

defineProps({
  events: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})
</script>
