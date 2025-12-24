<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-2">Event Akademik</h1>
        <p class="text-gray-600">Temukan dan daftar berbagai event akademik menarik</p>
      </div>
      
      <!-- Filter Tabs -->
      <div class="mb-8">
        <div class="flex flex-wrap gap-2">
          <button
            @click="selectedType = 'all'"
            :class="[
              'px-4 py-2 rounded-lg font-medium transition-colors',
              selectedType === 'all' 
                ? 'bg-green-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            ]"
          >
            Semua Event
          </button>
          
          <button
            v-for="type in eventTypes"
            :key="type.value"
            @click="selectedType = type.value"
            :class="[
              'px-4 py-2 rounded-lg font-medium transition-colors',
              selectedType === type.value 
                ? 'bg-green-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            ]"
          >
            {{ type.label }}
          </button>
        </div>
      </div>
      
      <!-- Event Grid -->
      <EventList :events="filteredEvents" :loading="eventStore.loading" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useEventStore } from '@/stores/event'
import EventList from '@/components/event/EventList.vue'

const eventStore = useEventStore()
const selectedType = ref('all')

const eventTypes = [
  { value: 'seminar', label: 'Seminar' },
  { value: 'workshop', label: 'Workshop' },
  { value: 'konferensi', label: 'Konferensi' },
  { value: 'webinar', label: 'Webinar' },
  { value: 'hackathon', label: 'Hackathon' }
]

const filteredEvents = computed(() => {
  if (selectedType.value === 'all') {
    return eventStore.upcomingEvents
  }
  return eventStore.eventsByType(selectedType.value)
})

onMounted(() => {
  eventStore.fetchEvents()
})
</script>
