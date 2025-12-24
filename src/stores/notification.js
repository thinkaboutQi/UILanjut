import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useNotificationStore = defineStore('notification', () => {
  // State
  const notifications = ref([])
  
  // Mock data
  const mockNotifications = [
    {
      id: '1',
      userId: '2',
      title: 'Karya Baru Diterbitkan',
      message: 'Dr. Ahmad Fauzi telah menerbitkan karya baru tentang Machine Learning',
      type: 'info',
      read: false,
      createdAt: new Date('2024-12-20')
    },
    {
      id: '2',
      userId: '2',
      title: 'Event Reminder',
      message: 'Workshop Web Development akan dimulai dalam 3 hari',
      type: 'warning',
      read: false,
      createdAt: new Date('2024-12-19')
    },
    {
      id: '3',
      userId: '2',
      title: 'Pendaftaran Berhasil',
      message: 'Anda berhasil terdaftar di Seminar Nasional Teknologi AI',
      type: 'success',
      read: true,
      createdAt: new Date('2024-12-18')
    }
  ]
  
  // Getters
  const unreadCount = computed(() => {
    return notifications.value.filter(n => !n.read).length
  })
  
  const unreadNotifications = computed(() => {
    return notifications.value.filter(n => !n.read)
  })
  
  const sortedNotifications = computed(() => {
    return [...notifications.value].sort((a, b) => b.createdAt - a.createdAt)
  })
  
  // Actions
  function fetchNotifications(userId) {
    // Simulasi fetch dari API
    notifications.value = mockNotifications.filter(n => n.userId === userId)
  }
  
  function addNotification(notification) {
    notifications.value.unshift({
      id: Date.now().toString(),
      ...notification,
      createdAt: new Date()
    })
  }
  
  function markAsRead(notificationId) {
    const notification = notifications.value.find(n => n.id === notificationId)
    if (notification) {
      notification.read = true
    }
  }
  
  function markAllAsRead() {
    notifications.value.forEach(n => n.read = true)
  }
  
  function deleteNotification(notificationId) {
    const index = notifications.value.findIndex(n => n.id === notificationId)
    if (index !== -1) {
      notifications.value.splice(index, 1)
    }
  }
  
  function clearAll() {
    notifications.value = []
  }
  
  return {
    notifications,
    unreadCount,
    unreadNotifications,
    sortedNotifications,
    fetchNotifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll
  }
})
