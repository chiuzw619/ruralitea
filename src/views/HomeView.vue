<template>
  <div class="home-view relative">
    <!-- Hero Section -->
    <HeroSection />

    <!-- Intro Header -->
    <section class="py-24 bg-tea-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center fade-in-up" ref="introRef">
          <span class="text-tea-500 tracking-[0.3em] uppercase text-sm mb-4 block">Our Collection</span>
          <h2 class="text-3xl md:text-4xl font-serif text-tea-800">隨四季流轉的茶香</h2>
          <div class="w-12 h-px bg-tea-300 mx-auto mt-8"></div>
        </div>
      </div>
    </section>

    <!-- Products Categorized Full-width Sections -->
    <div class="pb-24 bg-tea-50">
      <section 
        v-for="category in categories" 
        :key="category.categoryId" 
        :id="category.categoryId"
        :class="`scrollspy-section ${category.bgColor} transition-colors duration-1000 w-full`"
      >
        <div class="max-w-7xl mx-auto px-6 py-32">
          <!-- Category Header -->
          <div class="text-center mb-16 fade-in-up observer-target">
            <h3 class="text-3xl font-serif tracking-wider mb-4 transition-colors duration-500" :class="category.theme === 'dark' ? 'text-tea-100' : 'text-tea-900'">
              {{ category.categoryName }}
            </h3>
            <p class="font-light tracking-wide max-w-xl mx-auto transition-colors duration-500" :class="category.theme === 'dark' ? 'text-tea-300' : 'text-tea-600'">
              {{ category.categoryDesc }}
            </p>
            <div class="w-24 h-px mx-auto mt-8 opacity-50" :class="category.theme === 'dark' ? 'bg-tea-500' : 'bg-tea-300'"></div>
          </div>

          <!-- Products within Category -->
          <div class="space-y-32">
            <template v-for="(product, prodIndex) in category.products" :key="product.id">
              <div v-if="prodIndex !== 0" class="w-full flex justify-center fade-in-up observer-target">
                <span class="w-2 h-2 rounded-full opacity-50" :class="category.theme === 'dark' ? 'bg-tea-500' : 'bg-tea-300'"></span>
              </div>
              <ProductStory :product="product" :index="prodIndex" :theme="category.theme" />
            </template>
          </div>
        </div>
      </section>
    </div>

    <!-- Floating Side Navigation (ScrollSpy) -->
    <div class="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-3">
      <button 
        v-for="category in categories" 
        :key="`nav-${category.categoryId}`"
        @click="scrollToSection(category.categoryId)"
        class="group relative flex items-center justify-center rounded-full transition-all duration-500 ease-out shadow-sm"
        :class="[
          activeSection === category.categoryId 
            ? 'w-10 h-10 md:w-12 md:h-12 bg-tea-800 text-tea-100 shadow-md transform scale-110' 
            : 'w-8 h-8 md:w-10 md:h-10 bg-white/80 backdrop-blur-sm text-tea-600 border border-tea-200 hover:bg-tea-100 hover:border-tea-300'
        ]"
      >
        <span class="font-serif text-sm md:text-base">{{ category.navLabel }}</span>
        
        <!-- Tooltip -->
        <span class="absolute right-full mr-4 bg-tea-900 text-white text-xs tracking-wider px-3 py-1.5 rounded opacity-0 transform translate-x-4 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 hidden md:block whitespace-nowrap">
          {{ category.categoryName }}
        </span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import HeroSection from '../components/HeroSection.vue';
import ProductStory from '../components/ProductStory.vue';
import { categories } from '../data/mockData';

const introRef = ref(null);
const activeSection = ref(categories[0].categoryId);

let introObserver = null;
let sectionObserver = null;

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    // Account for fixed header height by offseting if necessary. Native scrollIntoView doesn't support offset directly.
    const headerOffset = 100;
    const elementPosition = el.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

onMounted(() => {
  // Fade-in observer
  introObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        introObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  if (introRef.value) introObserver.observe(introRef.value);
  document.querySelectorAll('.observer-target').forEach(el => introObserver.observe(el));

  // ScrollSpy Observer
  // Using rootMargin to effectively draw a line roughly in the middle of the viewport
  sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
        activeSection.value = entry.target.id;
      }
    });
  }, { 
    threshold: [0.1, 0.4, 0.6], 
    rootMargin: "-20% 0px -40% 0px"
  });

  document.querySelectorAll('.scrollspy-section').forEach(el => sectionObserver.observe(el));
});

onUnmounted(() => {
  if (introObserver) introObserver.disconnect();
  if (sectionObserver) sectionObserver.disconnect();
});
</script>
