<template>
  <section class="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-tea-900 border-b border-tea-800">
    <!-- Parallax Background Elements -->
    <div 
      class="absolute inset-0 pointer-events-none transition-transform duration-100 ease-out z-0"
      :style="{ transform: `translateY(${scrollY * 0.3}px)` }"
    >
      <!-- Sun/Moon Gradient Placeholder -->
      <div class="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[80vw] max-w-3xl aspect-square rounded-full bg-gradient-to-tr from-tea-600/30 to-tea-300/10 blur-[80px]"></div>
      
      <!-- Mountain Sillhouette Placeholder (SVG) -->
      <svg class="absolute bottom-0 w-full h-[60%] text-tea-800 fill-current" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path d="M0,256L48,229.3C96,203,192,149,288,149.3C384,149,480,203,576,213.3C672,224,768,192,864,165.3C960,139,1056,117,1152,117.3C1248,117,1344,139,1392,149.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
      </svg>
    </div>

    <!-- Fog overlay -->
    <div 
      class="absolute inset-0 pointer-events-none bg-gradient-to-t from-tea-900 to-transparent z-10"
      :style="{ opacity: Math.min(1, 0.4 + scrollY * 0.001) }"
    ></div>

    <!-- Content -->
    <div class="relative z-20 text-center px-6 max-w-2xl mx-auto mt-10">
      <h1 
        class="text-4xl md:text-6xl font-serif text-tea-50 mb-6 tracking-widest drop-shadow-lg"
        :style="{ transform: `translateY(${-scrollY * 0.15}px)` }"
      >
        高山雲霧出好茶
      </h1>
      <p 
        class="text-lg md:text-xl text-tea-200 leading-relaxed font-light mb-12 tracking-wide"
        :style="{ transform: `translateY(${-scrollY * 0.1}px)`, opacity: Math.max(0, 1 - scrollY * 0.002) }"
      >
        堅持傳統工藝，每一片茶葉皆來自台灣高海拔茶園。<br class="hidden md:block"/>
        從日出採摘到萎凋揉捻，封存山林間純粹的呼吸與靈氣。
      </p>
      
      <div 
        class="animate-bounce mt-10 text-tea-400 opacity-60"
        :style="{ opacity: Math.max(0, 0.6 - scrollY * 0.002) }"
      >
        <span class="text-xs tracking-[0.3em] uppercase block mb-2">向下探索茶品</span>
        <svg class="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const scrollY = ref(0);

const handleScroll = () => {
  scrollY.value = window.scrollY;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>
