<template>
  <footer class="bg-gray-900 text-gray-300 mt-auto">
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- About -->
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <BookOpen class="h-6 w-6 text-green-500" />
            <span class="text-lg font-bold text-white">Jelajah Karya</span>
          </div>
          <p class="text-sm text-gray-400">
            Platform online untuk mempublikasikan dan mencari karya ilmiah serta informasi event akademik.
          </p>
        </div>
        
        <!-- Quick Links -->
        <div>
          <h4 class="font-semibold text-white mb-4">Link Cepat</h4>
          <ul class="space-y-2 text-sm">
            <li>
              <router-link to="/karya" class="hover:text-green-500 transition-colors">
                Karya Ilmiah
              </router-link>
            </li>
            <li>
              <router-link to="/event" class="hover:text-green-500 transition-colors">
                Event Akademik
              </router-link>
            </li>
            <li>
              <router-link to="/bookmark" class="hover:text-green-500 transition-colors">
                Bookmark Saya
              </router-link>
            </li>
          </ul>
        </div>
        
        <!-- Support -->
        <div>
          <h4 class="font-semibold text-white mb-4">Dukungan</h4>
          <ul class="space-y-2 text-sm">
            <li>
              <a href="#" class="hover:text-green-500 transition-colors">
                Tentang Kami
              </a>
            </li>
            <li>
              <a href="#" class="hover:text-green-500 transition-colors">
                Panduan Pengguna
              </a>
            </li>
            <li>
              <a href="#" class="hover:text-green-500 transition-colors">
                FAQ
              </a>
            </li>
            <li>
              <a href="#" class="hover:text-green-500 transition-colors">
                Kontak
              </a>
            </li>
          </ul>
        </div>
        
        <!-- Contact -->
        <div>
          <h4 class="font-semibold text-white mb-4">Hubungi Kami</h4>
          <ul class="space-y-2 text-sm">
            <li class="flex items-center space-x-2">
              <Mail class="h-4 w-4" />
              <span>info@jelajahkarya.com</span>
            </li>
            <li class="flex items-center space-x-2">
              <Phone class="h-4 w-4" />
              <span>+62 21 1234 5678</span>
            </li>
            <li class="flex items-center space-x-2">
              <MapPin class="h-4 w-4" />
              <span>Jakarta, Indonesia</span>
            </li>
          </ul>
          
          <div class="flex items-center space-x-4 mt-4">
            <a href="#" class="hover:text-green-500 transition-colors">
              <Facebook class="h-5 w-5" />
            </a>
            <a href="#" class="hover:text-green-500 transition-colors">
              <Twitter class="h-5 w-5" />
            </a>
            <a href="#" class="hover:text-green-500 transition-colors">
              <Instagram class="h-5 w-5" />
            </a>
            <a href="#" class="hover:text-green-500 transition-colors">
              <Linkedin class="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      
      <hr class="border-gray-800 my-8" />
      
      <div class="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>&copy; 2024 Jelajah Karya. All rights reserved.</p>
        <div class="flex space-x-6 mt-4 md:mt-0">
          <a href="#" class="hover:text-green-500 transition-colors">Kebijakan Privasi</a>
          <a href="#" class="hover:text-green-500 transition-colors">Syarat & Ketentuan</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-vue-next'
</script>
