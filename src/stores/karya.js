import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useToast } from 'vue-toastification'
import { useAuthStore } from './auth'

export const useKaryaStore = defineStore('karya', () => {
  const toast = useToast()
  const authStore = useAuthStore()
  
  // State
  const karyaList = ref([])
  const currentKarya = ref(null)
  const loading = ref(false)
  const filters = ref({
    search: '',
    category: '',
    sortBy: 'newest'
  })
  
  // Mock data
  const mockKaryaData = [
    {
      id: '1',
      title: 'Implementasi Machine Learning untuk Prediksi Cuaca',
      authors: ['Dr. Ahmad Fauzi', 'Prof. Siti Nurhaliza'],
      abstract: 'Penelitian ini membahas penggunaan algoritma machine learning dalam memprediksi cuaca dengan akurasi tinggi...',
      category: 'Teknologi Informasi',
      keywords: ['machine learning', 'prediksi cuaca', 'AI'],
      file: 'karya-1.pdf',
      publishDate: new Date('2024-01-15'),
      userId: '1',
      bookmarkedBy: [],
      views: 245
    },
    {
      id: '2',
      title: 'Analisis Pengaruh Media Sosial terhadap Perilaku Konsumen',
      authors: ['Dr. Budi Santoso', 'Maria Wijaya, M.Psi'],
      abstract: 'Studi komprehensif tentang bagaimana media sosial mempengaruhi keputusan pembelian konsumen di era digital...',
      category: 'Psikologi',
      keywords: ['media sosial', 'perilaku konsumen', 'marketing'],
      file: 'karya-2.pdf',
      publishDate: new Date('2024-02-20'),
      userId: '2',
      bookmarkedBy: [],
      views: 189
    },
    {
      id: '3',
      title: 'Pengembangan Energi Terbarukan di Indonesia',
      authors: ['Prof. Ir. Hartono Wijaya', 'Dr. Eng. Dewi Lestari'],
      abstract: 'Analisis potensi dan strategi pengembangan energi terbarukan untuk mendukung keberlanjutan lingkungan...',
      category: 'Teknik',
      keywords: ['energi terbarukan', 'sustainability', 'green energy'],
      file: 'karya-3.pdf',
      publishDate: new Date('2024-03-10'),
      userId: '1',
      bookmarkedBy: [],
      views: 312
    },
    {
      id: '4',
      title: 'Metode Pembelajaran Aktif dalam Pendidikan Digital',
      authors: ['Dr. Rina Kusuma', 'Agus Setiawan, M.Pd'],
      abstract: 'Penelitian tentang efektivitas metode pembelajaran aktif dalam meningkatkan engagement siswa di era digital...',
      category: 'Pendidikan',
      keywords: ['pembelajaran aktif', 'pendidikan digital', 'student engagement'],
      file: 'karya-4.pdf',
      publishDate: new Date('2024-04-05'),
      userId: '3',
      bookmarkedBy: [],
      views: 156
    }
  ]
  
  // Getters
  const filteredKarya = computed(() => {
    let result = [...karyaList.value]
    
    // Filter by search
    if (filters.value.search) {
      const searchLower = filters.value.search.toLowerCase()
      result = result.filter(karya => 
        karya.title.toLowerCase().includes(searchLower) ||
        karya.authors.some(author => author.toLowerCase().includes(searchLower)) ||
        karya.keywords.some(keyword => keyword.toLowerCase().includes(searchLower))
      )
    }
    
    // Filter by category
    if (filters.value.category) {
      result = result.filter(karya => karya.category === filters.value.category)
    }
    
    // Sort
    switch (filters.value.sortBy) {
      case 'newest':
        result.sort((a, b) => b.publishDate - a.publishDate)
        break
      case 'oldest':
        result.sort((a, b) => a.publishDate - b.publishDate)
        break
      case 'mostViewed':
        result.sort((a, b) => b.views - a.views)
        break
      case 'title':
        result.sort((a, b) => a.title.localeCompare(b.title))
        break
    }
    
    return result
  })
  
  const bookmarkedKarya = computed(() => {
    if (!authStore.user) return []
    return karyaList.value.filter(karya => 
      karya.bookmarkedBy.includes(authStore.user.id)
    )
  })
  
  const categories = computed(() => {
    const cats = new Set(karyaList.value.map(k => k.category))
    return Array.from(cats).sort()
  })
  
  // Actions
  async function fetchKarya() {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      karyaList.value = mockKaryaData
    } catch (error) {
      toast.error('Gagal memuat data karya')
    } finally {
      loading.value = false
    }
  }
  
  async function fetchKaryaById(id) {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      const karya = karyaList.value.find(k => k.id === id) || mockKaryaData.find(k => k.id === id)
      if (karya) {
        currentKarya.value = karya
        // Increment views
        karya.views++
      }
      return karya
    } catch (error) {
      toast.error('Gagal memuat detail karya')
      return null
    } finally {
      loading.value = false
    }
  }
  
  async function uploadKarya(karyaData) {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newKarya = {
        id: Date.now().toString(),
        ...karyaData,
        publishDate: new Date(),
        userId: authStore.user.id,
        bookmarkedBy: [],
        views: 0
      }
      
      karyaList.value.unshift(newKarya)
      toast.success('Karya berhasil diunggah!')
      return true
    } catch (error) {
      toast.error('Gagal mengunggah karya')
      return false
    } finally {
      loading.value = false
    }
  }
  
  async function updateKarya(id, karyaData) {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const index = karyaList.value.findIndex(k => k.id === id)
      if (index !== -1) {
        karyaList.value[index] = {
          ...karyaList.value[index],
          ...karyaData
        }
        toast.success('Karya berhasil diperbarui!')
        return true
      }
      return false
    } catch (error) {
      toast.error('Gagal memperbarui karya')
      return false
    } finally {
      loading.value = false
    }
  }
  
  async function deleteKarya(id) {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const index = karyaList.value.findIndex(k => k.id === id)
      if (index !== -1) {
        karyaList.value.splice(index, 1)
        toast.success('Karya berhasil dihapus!')
        return true
      }
      return false
    } catch (error) {
      toast.error('Gagal menghapus karya')
      return false
    } finally {
      loading.value = false
    }
  }
  
  function toggleBookmark(karyaId) {
    if (!authStore.user) {
      toast.warning('Silakan login terlebih dahulu')
      return
    }
    
    const karya = karyaList.value.find(k => k.id === karyaId)
    if (karya) {
      const index = karya.bookmarkedBy.indexOf(authStore.user.id)
      if (index > -1) {
        karya.bookmarkedBy.splice(index, 1)
        toast.info('Bookmark dihapus')
      } else {
        karya.bookmarkedBy.push(authStore.user.id)
        toast.success('Ditambahkan ke bookmark')
      }
    }
  }
  
  function setFilters(newFilters) {
    filters.value = { ...filters.value, ...newFilters }
  }
  
  function resetFilters() {
    filters.value = {
      search: '',
      category: '',
      sortBy: 'newest'
    }
  }
  
  return {
    karyaList,
    currentKarya,
    loading,
    filters,
    filteredKarya,
    bookmarkedKarya,
    categories,
    fetchKarya,
    fetchKaryaById,
    uploadKarya,
    updateKarya,
    deleteKarya,
    toggleBookmark,
    setFilters,
    resetFilters
  }
})
