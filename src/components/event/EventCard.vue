<template>
  <div class="card hover:shadow-lg transition-shadow duration-300">
    <!-- Event Image -->
    <div class="relative h-48 overflow-hidden">
      <img 
        :src="event.image" 
        :alt="event.title"
        class="w-full h-full object-cover"
      />
      
      <!-- Event Type Badge -->
      <div class="absolute top-4 left-4">
        <span :class="typeBadgeClass">
          {{ typeLabel }}
        </span>
      </div>
      
      <!-- Status Badge -->
      <div class="absolute top-4 right-4">
        <span :class="statusBadgeClass">
          {{ statusLabel }}
        </span>
      </div>
    </div>
    
    <!-- Event Content -->
    <div class="p-6">
      <h3 class="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
        {{ event.title }}
      </h3>
      
      <p class="text-gray-600 text-sm mb-4 line-clamp-2">
        {{ event.description }}
      </p>
      
      <!-- Event Info -->
      <div class="space-y-2 mb-4">
        <div class="flex items-center text-sm text-gray-600">
          <Calendar class="h-4 w-4 mr-2 text-green-600" />
          <span>{{ formatDate(event.date) }}</span>
        </div>
        
        <div class="flex items-center text-sm text-gray-600">
          <MapPin class="h-4 w-4 mr-2 text-green-600" />
          <span>{{ event.location }}</span>
        </div>
        
        <div class="flex items-center text-sm text-gray-600">
          <Building class="h-4 w-4 mr-2 text-green-600" />
          <span>{{ event.organizer }}</span>
        </div>
      </div>
      
      <!-- Capacity Progress Bar -->
      <div class="mb-4">
        <div class="flex justify-between text-sm mb-1">
          <span class="text-gray-600">Kapasitas</span>
          <span class="font-medium text-gray-900">
            {{ event.registered }} / {{ event.capacity }}
          </span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2">
          <div 
            :class="progressBarClass"
            :style="{ width: `${progressPercentage}%` }"
            class="h-2 rounded-full transition-all duration-300"
          ></div>
        </div>
      </div>
      
      <!-- Action Button -->
      <router-link 
        :to="`/event/${event.id}`"
        class="btn-primary w-full text-center inline-block"
      >
        <Info class="h-4 w-4 inline mr-2" />
        Lihat Detail
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Calendar, MapPin, Building, Info } from 'lucide-vue-next'

const props = defineProps({
  event: {
    type: Object,
    required: true
  }
})

const typeLabels = {
  seminar: 'Seminar',
  workshop: 'Workshop',
  konferensi: 'Konferensi',
  webinar: 'Webinar',
  hackathon: 'Hackathon'
}

const typeLabel = computed(() => typeLabels[props.event.type] || props.event.type)

const typeBadgeClass = computed(() => {
  const baseClass = 'px-3 py-1 rounded-full text-xs font-semibold '
  const typeClasses = {
    seminar: 'bg-blue-100 text-blue-800',
    workshop: 'bg-purple-100 text-purple-800',
    konferensi: 'bg-indigo-100 text-indigo-800',
    webinar: 'bg-cyan-100 text-cyan-800',
    hackathon: 'bg-orange-100 text-orange-800'
  }
  return baseClass + (typeClasses[props.event.type] || 'bg-gray-100 text-gray-800')
})

const statusLabel = computed(() => {
  const labels = {
    open: 'Dibuka',
    closed: 'Ditutup',
    full: 'Penuh'
  }
  return labels[props.event.status] || props.event.status
})

const statusBadgeClass = computed(() => {
  const baseClass = 'px-3 py-1 rounded-full text-xs font-semibold '
  const statusClasses = {
    open: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
    full: 'bg-red-100 text-red-800'
  }
  return baseClass + (statusClasses[props.event.status] || 'bg-gray-100 text-gray-800')
})

const progressPercentage = computed(() => {
  return Math.min((props.event.registered / props.event.capacity) * 100, 100)
})

const progressBarClass = computed(() => {
  const percentage = progressPercentage.value
  if (percentage >= 90) return 'bg-red-600'
  if (percentage >= 70) return 'bg-yellow-500'
  return 'bg-green-600'
})

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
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
