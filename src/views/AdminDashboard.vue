<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4">
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p class="text-gray-600">Kelola pengguna, karya, dan event</p>
      </div>
      
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 mb-1">Total Pengguna</p>
              <p class="text-3xl font-bold text-gray-900">1,234</p>
            </div>
            <div class="bg-blue-100 p-3 rounded-lg">
              <Users class="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <p class="text-sm text-green-600 mt-2">+12% dari bulan lalu</p>
        </div>
        
        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 mb-1">Total Karya</p>
              <p class="text-3xl font-bold text-gray-900">{{ karyaStore.karyaList.length }}</p>
            </div>
            <div class="bg-green-100 p-3 rounded-lg">
              <FileText class="h-8 w-8 text-green-600" />
            </div>
          </div>
          <p class="text-sm text-green-600 mt-2">+8% dari bulan lalu</p>
        </div>
        
        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 mb-1">Total Event</p>
              <p class="text-3xl font-bold text-gray-900">{{ eventStore.eventList.length }}</p>
            </div>
            <div class="bg-purple-100 p-3 rounded-lg">
              <Calendar class="h-8 w-8 text-purple-600" />
            </div>
          </div>
          <p class="text-sm text-green-600 mt-2">+15% dari bulan lalu</p>
        </div>
        
        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 mb-1">Total Views</p>
              <p class="text-3xl font-bold text-gray-900">{{ totalViews }}</p>
            </div>
            <div class="bg-orange-100 p-3 rounded-lg">
              <Eye class="h-8 w-8 text-orange-600" />
            </div>
          </div>
          <p class="text-sm text-green-600 mt-2">+20% dari bulan lalu</p>
        </div>
      </div>
      
      <!-- Tabs -->
      <div class="mb-6">
        <div class="border-b border-gray-200">
          <nav class="flex space-x-8">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                activeTab === tab.id
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              {{ tab.label }}
            </button>
          </nav>
        </div>
      </div>
      
      <!-- Tab Content -->
      <div class="bg-white rounded-lg shadow-md">
        <!-- Users Tab -->
        <div v-if="activeTab === 'users'" class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-semibold text-gray-900">Manajemen Pengguna</h2>
            <button class="btn-primary">
              <UserPlus class="h-5 w-5 mr-2 inline" />
              Tambah Pengguna
            </button>
          </div>
          
          <div class="overflow-x-auto">
            <table class="min-w-full">
              <thead>
                <tr class="border-b border-gray-200">
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pengguna
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Institusi
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr v-for="user in mockUsers" :key="user.id">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <img :src="user.avatar" alt="" class="h-10 w-10 rounded-full" />
                      <div class="ml-4">
                        <div class="font-medium text-gray-900">{{ user.name }}</div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ user.email }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span :class="[
                      'px-2 py-1 text-xs font-semibold rounded-full',
                      user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'
                    ]">
                      {{ user.role }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ user.institution }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm">
                    <button class="text-blue-600 hover:text-blue-900 mr-4">Edit</button>
                    <button class="text-red-600 hover:text-red-900">Hapus</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <!-- Karya Tab -->
        <div v-if="activeTab === 'karya'" class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-semibold text-gray-900">Manajemen Karya</h2>
          </div>
          
          <div class="space-y-4">
            <div 
              v-for="karya in karyaStore.karyaList" 
              :key="karya.id"
              class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div class="flex justify-between items-start">
                <div class="flex-1">
                  <h3 class="font-semibold text-gray-900 mb-1">{{ karya.title }}</h3>
                  <p class="text-sm text-gray-600 mb-2">{{ karya.authors.join(', ') }}</p>
                  <div class="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{{ karya.category }}</span>
                    <span>{{ karya.views }} views</span>
                    <span>{{ formatDate(karya.publishDate) }}</span>
                  </div>
                </div>
                <div class="flex space-x-2">
                  <button class="p-2 text-blue-600 hover:bg-blue-50 rounded">
                    <Edit class="h-5 w-5" />
                  </button>
                  <button class="p-2 text-red-600 hover:bg-red-50 rounded">
                    <Trash class="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Event Tab -->
        <div v-if="activeTab === 'events'" class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-semibold text-gray-900">Manajemen Event</h2>
            <button class="btn-primary">
              <Plus class="h-5 w-5 mr-2 inline" />
              Tambah Event
            </button>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div 
              v-for="event in eventStore.eventList" 
              :key="event.id"
              class="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              <img :src="event.image" :alt="event.title" class="w-full h-40 object-cover" />
              <div class="p-4">
                <h3 class="font-semibold text-gray-900 mb-2">{{ event.title }}</h3>
                <div class="flex items-center justify-between text-sm text-gray-600 mb-3">
                  <span>{{ event.type }}</span>
                  <span>{{ event.registered }}/{{ event.capacity }}</span>
                </div>
                <div class="flex space-x-2">
                  <button class="flex-1 btn-secondary text-sm">
                    <Edit class="h-4 w-4 mr-1 inline" />
                    Edit
                  </button>
                  <button class="flex-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-sm">
                    <Trash class="h-4 w-4 mr-1 inline" />
                    Hapus
                  </button>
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
import { ref, computed, onMounted } from 'vue'
import { 
  Users, FileText, Calendar, Eye, UserPlus, Edit, Trash, Plus 
} from 'lucide-vue-next'
import { useKaryaStore } from '@/stores/karya'
import { useEventStore } from '@/stores/event'

const karyaStore = useKaryaStore()
const eventStore = useEventStore()

const activeTab = ref('users')

const tabs = [
  { id: 'users', label: 'Pengguna' },
  { id: 'karya', label: 'Karya Ilmiah' },
  { id: 'events', label: 'Event' }
]

const mockUsers = [
  {
    id: '1',
    name: 'Admin Jelajah Karya',
    email: 'admin@jelajahkarya.com',
    role: 'admin',
    institution: 'Jelajah Karya',
    avatar: 'https://ui-avatars.com/api/?name=Admin'
  },
  {
    id: '2',
    name: 'User Demo',
    email: 'user@example.com',
    role: 'user',
    institution: 'Universitas Demo',
    avatar: 'https://ui-avatars.com/api/?name=User+Demo'
  },
  {
    id: '3',
    name: 'Dr. Ahmad Fauzi',
    email: 'ahmad@university.ac.id',
    role: 'user',
    institution: 'Universitas Indonesia',
    avatar: 'https://ui-avatars.com/api/?name=Ahmad+Fauzi'
  }
]

const totalViews = computed(() => {
  return karyaStore.karyaList.reduce((sum, karya) => sum + karya.views, 0)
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
