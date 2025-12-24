import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useToast } from 'vue-toastification'
import { useAuthStore } from './auth'

export const useEventStore = defineStore('event', () => {
  const toast = useToast()
  const authStore = useAuthStore()
  
  // State
  const eventList = ref([])
  const currentEvent = ref(null)
  const loading = ref(false)
  const myRegistrations = ref([])
  
  // Mock data dengan gambar Unsplash
  const mockEventData = [
    {
      id: '1',
      title: 'Seminar Nasional Teknologi AI',
      description: 'Seminar membahas perkembangan terkini teknologi Artificial Intelligence dan implementasinya di Indonesia.',
      type: 'seminar',
      date: new Date('2024-06-15'),
      location: 'Auditorium Universitas Indonesia',
      capacity: 200,
      registered: 145,
      status: 'open',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      organizer: 'Himpunan Mahasiswa Teknik Informatika'
    },
    {
      id: '2',
      title: 'Workshop Web Development Modern',
      description: 'Pelatihan intensif pengembangan web menggunakan Vue.js, React, dan teknologi terkini lainnya.',
      type: 'workshop',
      date: new Date('2024-07-20'),
      location: 'Lab Komputer Gedung F',
      capacity: 50,
      registered: 48,
      status: 'open',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
      organizer: 'Tech Community Indonesia'
    },
    {
      id: '3',
      title: 'Konferensi Internasional Pendidikan 2024',
      description: 'Konferensi internasional yang membahas inovasi dan tren pendidikan global.',
      type: 'konferensi',
      date: new Date('2024-08-10'),
      location: 'Jakarta Convention Center',
      capacity: 500,
      registered: 500,
      status: 'full',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800',
      organizer: 'Asosiasi Pendidik Indonesia'
    },
    {
      id: '4',
      title: 'Webinar: Future of Renewable Energy',
      description: 'Webinar internasional tentang masa depan energi terbarukan dan sustainability.',
      type: 'webinar',
      date: new Date('2024-09-05'),
      location: 'Online (Zoom)',
      capacity: 1000,
      registered: 673,
      status: 'open',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800',
      organizer: 'Green Energy Foundation'
    },
    {
      id: '5',
      title: 'Hackathon Inovasi Digital 2024',
      description: 'Kompetisi pengembangan aplikasi dan solusi digital untuk menyelesaikan masalah sosial.',
      type: 'hackathon',
      date: new Date('2024-10-12'),
      location: 'Innovation Hub Jakarta',
      capacity: 100,
      registered: 87,
      status: 'open',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
      organizer: 'Digital Innovation Lab'
    },
    {
      id: '6',
      title: 'Workshop Data Science & Analytics',
      description: 'Pelatihan praktis analisis data menggunakan Python, Pandas, dan tools modern.',
      type: 'workshop',
      date: new Date('2024-11-08'),
      location: 'Online & Offline Hybrid',
      capacity: 75,
      registered: 62,
      status: 'open',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      organizer: 'Data Science Community'
    }
  ]
  
  // Getters
  const upcomingEvents = computed(() => {
    const now = new Date()
    return eventList.value
      .filter(event => event.date > now)
      .sort((a, b) => a.date - b.date)
  })
  
  const eventsByType = computed(() => {
    return (type) => eventList.value.filter(event => event.type === type)
  })
  
  const myEvents = computed(() => {
    if (!authStore.user) return []
    return eventList.value.filter(event => 
      myRegistrations.value.includes(event.id)
    )
  })
  
  // Actions
  async function fetchEvents() {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      eventList.value = mockEventData
    } catch (error) {
      toast.error('Gagal memuat data event')
    } finally {
      loading.value = false
    }
  }
  
  async function fetchEventById(id) {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      const event = eventList.value.find(e => e.id === id) || mockEventData.find(e => e.id === id)
      if (event) {
        currentEvent.value = event
      }
      return event
    } catch (error) {
      toast.error('Gagal memuat detail event')
      return null
    } finally {
      loading.value = false
    }
  }
  
  async function createEvent(eventData) {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newEvent = {
        id: Date.now().toString(),
        ...eventData,
        registered: 0,
        status: 'open'
      }
      
      eventList.value.unshift(newEvent)
      toast.success('Event berhasil dibuat!')
      return true
    } catch (error) {
      toast.error('Gagal membuat event')
      return false
    } finally {
      loading.value = false
    }
  }
  
  async function updateEvent(id, eventData) {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const index = eventList.value.findIndex(e => e.id === id)
      if (index !== -1) {
        eventList.value[index] = {
          ...eventList.value[index],
          ...eventData
        }
        toast.success('Event berhasil diperbarui!')
        return true
      }
      return false
    } catch (error) {
      toast.error('Gagal memperbarui event')
      return false
    } finally {
      loading.value = false
    }
  }
  
  async function deleteEvent(id) {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const index = eventList.value.findIndex(e => e.id === id)
      if (index !== -1) {
        eventList.value.splice(index, 1)
        toast.success('Event berhasil dihapus!')
        return true
      }
      return false
    } catch (error) {
      toast.error('Gagal menghapus event')
      return false
    } finally {
      loading.value = false
    }
  }
  
  async function registerEvent(eventId) {
    if (!authStore.user) {
      toast.warning('Silakan login terlebih dahulu')
      return false
    }
    
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const event = eventList.value.find(e => e.id === eventId)
      if (!event) return false
      
      if (event.registered >= event.capacity) {
        toast.error('Event sudah penuh')
        return false
      }
      
      if (myRegistrations.value.includes(eventId)) {
        toast.warning('Anda sudah terdaftar di event ini')
        return false
      }
      
      event.registered++
      if (event.registered >= event.capacity) {
        event.status = 'full'
      }
      
      myRegistrations.value.push(eventId)
      toast.success('Berhasil mendaftar event!')
      return true
    } catch (error) {
      toast.error('Gagal mendaftar event')
      return false
    } finally {
      loading.value = false
    }
  }
  
  async function unregisterEvent(eventId) {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const event = eventList.value.find(e => e.id === eventId)
      if (!event) return false
      
      const regIndex = myRegistrations.value.indexOf(eventId)
      if (regIndex === -1) {
        toast.warning('Anda belum terdaftar di event ini')
        return false
      }
      
      event.registered--
      if (event.status === 'full' && event.registered < event.capacity) {
        event.status = 'open'
      }
      
      myRegistrations.value.splice(regIndex, 1)
      toast.success('Berhasil membatalkan pendaftaran')
      return true
    } catch (error) {
      toast.error('Gagal membatalkan pendaftaran')
      return false
    } finally {
      loading.value = false
    }
  }
  
  function isRegistered(eventId) {
    return myRegistrations.value.includes(eventId)
  }
  
  return {
    eventList,
    currentEvent,
    loading,
    myRegistrations,
    upcomingEvents,
    eventsByType,
    myEvents,
    fetchEvents,
    fetchEventById,
    createEvent,
    updateEvent,
    deleteEvent,
    registerEvent,
    unregisterEvent,
    isRegistered
  }
})
