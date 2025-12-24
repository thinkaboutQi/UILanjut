<template>
  <Menu as="div" class="relative">
    <MenuButton class="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
      <Bell class="h-5 w-5 text-gray-600" />
      <span 
        v-if="notificationStore.unreadCount > 0"
        class="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center"
      >
        {{ notificationStore.unreadCount > 9 ? '9+' : notificationStore.unreadCount }}
      </span>
    </MenuButton>
    
    <transition
      enter-active-class="transition duration-100 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-75 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <MenuItems class="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto">
        <div class="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
          <h3 class="font-semibold text-gray-900">Notifikasi</h3>
          <button 
            v-if="notificationStore.unreadCount > 0"
            @click="notificationStore.markAllAsRead()"
            class="text-xs text-green-600 hover:text-green-700"
          >
            Tandai semua dibaca
          </button>
        </div>
        
        <div v-if="notificationStore.notifications.length === 0" class="px-4 py-8 text-center">
          <BellOff class="h-12 w-12 text-gray-400 mx-auto mb-2" />
          <p class="text-sm text-gray-500">Tidak ada notifikasi</p>
        </div>
        
        <div v-else>
          <MenuItem 
            v-for="notification in notificationStore.sortedNotifications" 
            :key="notification.id"
            v-slot="{ active }"
          >
            <div
              :class="[
                active ? 'bg-gray-50' : '',
                !notification.read ? 'bg-green-50' : '',
                'px-4 py-3 border-b border-gray-100 cursor-pointer'
              ]"
              @click="handleNotificationClick(notification)"
            >
              <div class="flex items-start space-x-3">
                <div :class="notificationIconClass(notification.type)">
                  <component :is="notificationIcon(notification.type)" class="h-4 w-4" />
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-900">
                    {{ notification.title }}
                  </p>
                  <p class="text-xs text-gray-600 mt-1">
                    {{ notification.message }}
                  </p>
                  <p class="text-xs text-gray-400 mt-1">
                    {{ formatTime(notification.createdAt) }}
                  </p>
                </div>
                <button
                  @click.stop="notificationStore.deleteNotification(notification.id)"
                  class="text-gray-400 hover:text-red-600"
                >
                  <X class="h-4 w-4" />
                </button>
              </div>
            </div>
          </MenuItem>
        </div>
      </MenuItems>
    </transition>
  </Menu>
</template>

<script setup>
import { onMounted } from 'vue'
import { Menu as MenuIcon, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import { Bell, BellOff, Info, CheckCircle, AlertTriangle, AlertCircle, X } from 'lucide-vue-next'
import { useNotificationStore } from '@/stores/notification'
import { useAuthStore } from '@/stores/auth'

const notificationStore = useNotificationStore()
const authStore = useAuthStore()

onMounted(() => {
  if (authStore.user) {
    notificationStore.fetchNotifications(authStore.user.id)
  }
})

const handleNotificationClick = (notification) => {
  if (!notification.read) {
    notificationStore.markAsRead(notification.id)
  }
}

const notificationIcon = (type) => {
  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: AlertCircle
  }
  return icons[type] || Info
}

const notificationIconClass = (type) => {
  const baseClass = 'p-2 rounded-lg '
  const typeClasses = {
    info: 'bg-blue-100 text-blue-600',
    success: 'bg-green-100 text-green-600',
    warning: 'bg-yellow-100 text-yellow-600',
    error: 'bg-red-100 text-red-600'
  }
  return baseClass + (typeClasses[type] || typeClasses.info)
}

const formatTime = (date) => {
  const now = new Date()
  const notifDate = new Date(date)
  const diffMs = now - notifDate
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)
  
  if (diffMins < 1) return 'Baru saja'
  if (diffMins < 60) return `${diffMins} menit yang lalu`
  if (diffHours < 24) return `${diffHours} jam yang lalu`
  if (diffDays < 7) return `${diffDays} hari yang lalu`
  
  return notifDate.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}
</script>
