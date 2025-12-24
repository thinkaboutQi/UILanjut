# 🎓 Jelajah Karya - Platform Karya Ilmiah & Event Akademik

Platform online berbasis Vue.js untuk mempublikasikan dan mencari karya ilmiah serta informasi event akademik di Indonesia dengan tema warna hijau yang modern dan responsif.

## ✨ Fitur Lengkap

### 🔐 Autentikasi
- ✅ Login dengan validasi
- ✅ Register pengguna baru
- ✅ Reset password
- ✅ Role-based access (Admin & User)
- ✅ Session management dengan localStorage

### 📚 Manajemen Karya Ilmiah
- ✅ Unggah karya ilmiah baru
- ✅ Edit & hapus karya
- ✅ Pencarian dengan filter (kategori, kata kunci, penulis)
- ✅ Sorting (terbaru, terlama, paling banyak dilihat, judul)
- ✅ Detail karya dengan abstrak lengkap
- ✅ Download PDF
- ✅ View counter
- ✅ Bookmark system

### 🎪 Manajemen Event Akademik
- ✅ Tampilan event dalam bentuk **tile/card dengan gambar**
- ✅ 5 tipe event: Seminar, Workshop, Konferensi, Webinar, Hackathon
- ✅ Gambar unik dari Unsplash untuk setiap tipe event
- ✅ **Progress bar kapasitas peserta** dengan color coding
- ✅ **Badge status pendaftaran** (Open, Full, Closed)
- ✅ Filter event berdasarkan tipe
- ✅ Pendaftaran & pembatalan event
- ✅ Detail event lengkap
- ✅ Event reminder

### 🔖 Sistem Bookmark
- ✅ Bookmark karya favorit
- ✅ Halaman khusus bookmark
- ✅ Toggle bookmark dengan animasi

### 🔔 Sistem Notifikasi
- ✅ Notification bell dengan badge counter
- ✅ Notifikasi real-time (mock)
- ✅ Mark as read
- ✅ 4 tipe notifikasi (info, success, warning, error)

### 👨‍💼 Panel Admin
- ✅ Dashboard dengan statistik
- ✅ Manajemen pengguna
- ✅ Manajemen karya ilmiah
- ✅ Manajemen event
- ✅ Role-based access control

### 🎨 UI/UX
- ✅ **Tema hijau konsisten** (green-600, emerald-600)
- ✅ **Navbar horizontal responsif** dengan dropdown user menu
- ✅ Landing page menarik dengan hero section
- ✅ Mobile-friendly (responsive design)
- ✅ Toast notifications
- ✅ Loading states & skeleton screens
- ✅ Smooth transitions & animations
- ✅ Custom scrollbar

## 🚀 Teknologi

- **Framework**: Vue.js 3 (Composition API)
- **State Management**: Pinia
- **Routing**: Vue Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide Vue Next
- **UI Components**: Headless UI
- **Notifications**: Vue Toastification
- **Build Tool**: Vite

## 📦 Instalasi

### 1. Setup Project

```bash
# Install Node.js (versi 18 atau lebih tinggi)
# Download dari: https://nodejs.org/

# Buat project Vue baru
npm create vue@latest jelajah-karya

# Pilih opsi berikut:
# ✅ Vue Router? Yes
# ✅ Pinia? Yes
# ❌ TypeScript? No
# ❌ JSX Support? No
# ✅ ESLint? Yes
# ✅ Prettier? Yes

cd jelajah-karya
```

### 2. Install Dependencies

```bash
# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Install dependencies tambahan
npm install axios vue-toastification lucide-vue-next @headlessui/vue
```

### 3. Copy Kode

Salin semua file dari folder `/vue-code/` ke project Anda:

```
jelajah-karya/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.vue
│   │   │   └── Footer.vue
│   │   ├── event/
│   │   │   ├── EventCard.vue
│   │   │   └── EventList.vue
│   │   └── notification/
│   │       └── NotificationBell.vue
│   ├── views/
│   │   ├── Home.vue
│   │   ├── Login.vue
│   │   ├── Register.vue
│   │   ├── ResetPassword.vue
│   │   ├── KaryaPage.vue
│   │   ├── KaryaDetail.vue
│   │   ├── EventPage.vue
│   │   ├── EventDetail.vue
│   │   ├── Bookmark.vue
│   │   ├── Profile.vue
│   │   └── AdminDashboard.vue
│   ├── stores/
│   │   ├── auth.js
│   │   ├── karya.js
│   │   ├── event.js
│   │   └── notification.js
│   ├── router/
│   │   └── index.js
│   ├── assets/
│   │   └── main.css
│   ├── App.vue
│   └── main.js
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── index.html
```

### 4. Jalankan Development Server

```bash
npm install
npm run dev
```

Buka browser di `http://localhost:5173`

## 🔑 Demo Accounts

Gunakan akun berikut untuk testing:

### Admin
- **Email**: `admin@jelajahkarya.com`
- **Password**: `admin123`
- **Akses**: Full access termasuk Admin Dashboard

### User
- **Email**: `user@example.com`
- **Password**: `user123`
- **Akses**: User features (karya, event, bookmark)

## 📱 Fitur Halaman

### 1. Landing Page (/)
- Hero section dengan gradient hijau
- Feature highlights
- Karya terbaru (3 items)
- Event mendatang (3 items dengan gambar)
- CTA section

### 2. Karya Ilmiah (/karya)
- Search bar dengan filter kategori
- Sorting options
- Grid layout dengan cards
- Bookmark toggle
- View counter

### 3. Detail Karya (/karya/:id)
- Informasi lengkap karya
- Abstrak & kata kunci
- Download button
- Related works
- Bookmark action

### 4. Event (/event)
- **Filter tabs** berdasarkan tipe event
- **Tile grid layout** dengan gambar Unsplash
- **Progress bar kapasitas** (hijau → kuning → merah)
- **Badge status** (Dibuka, Penuh, Ditutup)
- Event info (tanggal, lokasi, penyelenggara)

### 5. Detail Event (/event/:id)
- Hero image
- Informasi lengkap event
- **Sidebar pendaftaran** dengan progress bar
- Button daftar/batalkan
- Social share buttons

### 6. Bookmark (/bookmark)
- Daftar karya yang dibookmark
- Quick access ke detail
- Remove bookmark

### 7. Profile (/profile)
- Avatar & info user
- Statistik (karya, bookmark, event)
- Daftar event terdaftar
- Edit profile (UI ready)

### 8. Admin Dashboard (/admin)
- Statistics cards
- Tabs: Users, Karya, Events
- CRUD operations (UI ready)
- User management table
- Event grid dengan gambar

## 🎨 Tema Warna Hijau

Aplikasi menggunakan skema warna hijau yang konsisten:

```css
Primary Green: #16a34a (green-600)
Secondary Green: #10b981 (emerald-600)
Light Green: #dcfce7 (green-100)
Dark Green: #15803d (green-700)
```

## 📊 Mock Data

Aplikasi menggunakan mock data untuk demonstrasi:

- **Karya**: 4 karya sample dari berbagai kategori
- **Event**: 6 event dengan gambar Unsplash untuk setiap tipe
- **Notifikasi**: 3 notifikasi sample
- **Users**: 3 pengguna (admin & users)

## 🔄 State Management (Pinia)

### Auth Store
- Login, register, logout
- Session persistence
- Role checking

### Karya Store
- Fetch, create, update, delete
- Search & filter
- Bookmark management

### Event Store
- Fetch events
- Register/unregister
- Filter by type

### Notification Store
- Notification management
- Read/unread status
- Badge counter

## 🌐 Routing

Protected routes dengan navigation guards:

- **Guest routes**: Login, Register, Reset Password
- **Auth required**: Bookmark, Profile, Admin
- **Admin only**: Admin Dashboard

## 📝 Customization

### Ganti dengan API Real

Edit file di `src/stores/*.js` dan ganti mock data dengan API calls:

```javascript
// Contoh di karya.js
async function fetchKarya() {
  loading.value = true
  try {
    const response = await axios.get('/api/karya')
    karyaList.value = response.data
  } catch (error) {
    toast.error('Gagal memuat data karya')
  } finally {
    loading.value = false
  }
}
```

### Tambah Gambar Event Custom

Edit `mockEventData` di `src/stores/event.js`:

```javascript
image: 'https://your-image-url.com/event.jpg'
```

### Ubah Warna Tema

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    600: '#your-color',
    // ...
  }
}
```

## 🚢 Production Build

```bash
npm run build
npm run preview
```

Build output akan ada di folder `dist/`

## 📖 Struktur Komponen

```
App.vue
├── Navbar (sticky top)
│   ├── Logo & Brand
│   ├── Navigation Links
│   ├── NotificationBell
│   └── User Dropdown Menu
├── RouterView (main content)
│   ├── Home
│   ├── KaryaPage
│   │   └── KaryaList
│   ├── EventPage
│   │   └── EventList
│   │       └── EventCard (with image & progress bar)
│   └── ...other pages
└── Footer
```

## 🐛 Troubleshooting

### Port sudah digunakan
```bash
# Ubah port di vite.config.js
server: {
  port: 3000
}
```

### Module not found
```bash
npm install
# atau
npm ci
```

### Tailwind tidak bekerja
```bash
# Pastikan file sudah benar:
# - tailwind.config.js
# - postcss.config.js
# - src/assets/main.css
```

## 🤝 Kontribusi

Untuk development lebih lanjut:

1. Fork repository
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 Lisensi

MIT License - bebas digunakan untuk project pribadi atau komersial.

## 📞 Support

Jika ada pertanyaan atau issue, buat issue di repository atau hubungi tim development.

---

**Dibuat dengan ❤️ menggunakan Vue.js 3 + Tailwind CSS**

**Version**: 1.0.0  
**Last Updated**: Desember 2024
