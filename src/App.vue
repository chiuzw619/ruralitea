<template>
  <router-view v-if="route.meta.bare" />
  <div v-else class="min-h-screen bg-tea-50 selection:bg-tea-200 selection:text-tea-900 overflow-x-hidden flex flex-col">
    <!-- Navbar / Floating Cart Trigger -->
    <header 
      class="fixed top-0 left-0 w-full z-40 transition-all duration-300"
      :class="scrolled || !isHome ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'"
    >
      <div class="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div class="flex items-center gap-8">
          <router-link to="/" class="text-2xl font-serif tracking-widest cursor-pointer transition-colors" :class="scrolled || !isHome ? 'text-tea-800' : 'text-white drop-shadow-md'">
            山茶 <span class="text-sm tracking-[0.4em] ml-2 font-sans font-light opacity-80">RURALITEA</span>
          </router-link>
          <nav class="hidden md:flex gap-6 text-sm tracking-widest ml-4 transition-colors" :class="scrolled || !isHome ? 'text-tea-600' : 'text-white/90 drop-shadow-sm'">
            <router-link to="/classic" class="hover:text-tea-900 transition-all font-medium" active-class="border-b border-current pb-1" exact>首頁選購</router-link>
            <router-link to="/about" class="hover:text-tea-900 transition-all font-medium" active-class="border-b border-current pb-1">關於丘山</router-link>
          </nav>
        </div>
        <button 
          @click="openCart" 
          class="relative group flex items-center justify-center p-3 rounded-full transition-all duration-300"
          :class="scrolled || !isHome ? 'bg-tea-100 text-tea-800 hover:bg-tea-200' : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
          </svg>
          <!-- Badge -->
          <span 
            v-if="cartItemCount > 0" 
            class="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md transform group-hover:scale-110 transition-transform"
          >
            {{ cartItemCount }}
          </span>
        </button>
      </div>
    </header>

    <main class="flex-1">
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Footer -->
    <footer class="bg-tea-900 text-tea-200 py-16 text-center border-t border-tea-800">
      <div class="max-w-4xl mx-auto px-6">
        <div class="text-2xl font-serif tracking-widest text-white mb-6">山茶 RURALITEA</div>
        <p class="text-sm text-tea-400 font-light tracking-wide mb-8">
          本站為概念示範作品，實際不提供販售服務。<br>
          © 2026 Ruralitea Concept. All rights reserved.
        </p>
      </div>
    </footer>

    <!-- Cart Sidebar Component -->
    <CartSidebar />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import CartSidebar from './components/CartSidebar.vue';
import { useCart } from './composables/useCart';

const { openCart, cartItemCount } = useCart();
const route = useRoute();

const scrolled = ref(false);
const isHome = computed(() => route.name === 'classic');

const handleScroll = () => {
  scrolled.value = window.scrollY > 100;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style>
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
