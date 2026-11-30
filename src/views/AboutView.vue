<template>
  <div class="relative min-h-screen bg-tea-50 overflow-hidden text-tea-900 cursor-none" ref="pageRef">
    <!-- Custom Cursor -->
    <div 
      class="fixed top-0 left-0 w-3 h-3 bg-tea-800 rounded-full pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
      :class="{ 'scale-0': cursorHidden }"
      :style="{ left: `${mouseX}px`, top: `${mouseY}px` }"
    ></div>
    <div 
      class="fixed top-0 left-0 rounded-full border border-tea-600 pointer-events-none z-[9998] transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
      :class="[
        cursorHidden ? 'opacity-0 scale-50' : 'opacity-100',
        isHovering ? 'w-16 h-16 bg-tea-200 mix-blend-difference border-transparent' : 'w-8 h-8 bg-transparent'
      ]"
      :style="{ left: `${trailX}px`, top: `${trailY}px` }"
    ></div>

    <!-- Content -->
    <div class="pt-32 pb-24 px-6 max-w-5xl mx-auto">
      
      <!-- Brand Story -->
      <section class="text-center mb-32 fade-in-up" ref="storyRef">
        <span class="text-tea-500 tracking-[0.3em] uppercase text-sm mb-4 block">About Us</span>
        <h1 class="text-5xl md:text-6xl font-serif text-tea-900 mb-8 cursor-hover-target">丘山茶坊</h1>
        <div class="w-16 h-px bg-tea-300 mx-auto mb-8"></div>
        <div class="max-w-2xl mx-auto space-y-6 text-lg text-tea-700 leading-loose">
          <p>
            「丘山」取自大自然中最純粹的地貌。我們深信，每一片茶葉都是土地與氣候交織的心血結晶。
          </p>
          <p>
            創立於 1980 年代，從台灣中部高海拔山區起步，我們堅持與自然共生，採用友善農法，不僅守護這片土地，更希望將深山裡的純淨氣息，透過茶湯傳遞給每一位品茗者。
          </p>
          <p>
            放下塵世的喧囂，來丘山，找回內心的平靜。
          </p>
        </div>
      </section>

      <!-- Images Grid (Scroll reveal) -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
        <div class="fade-in-up aspect-[4/5] bg-gradient-to-br from-tea-200 to-tea-400 rounded-2xl cursor-hover-target group relative overflow-hidden" ref="img1Ref">
          <div class="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
          <div class="absolute bottom-6 left-6 text-white font-serif text-2xl tracking-wider mix-blend-overlay">高海拔茶園</div>
        </div>
        <div class="fade-in-up aspect-[4/5] bg-gradient-to-tl from-tea-700 to-tea-900 rounded-2xl cursor-hover-target group relative overflow-hidden mt-0 md:mt-16" ref="img2Ref">
          <div class="absolute inset-0 bg-white/10 group-hover:bg-white/0 transition-colors duration-500"></div>
          <div class="absolute top-6 right-6 text-white font-serif text-2xl tracking-wider mix-blend-overlay">傳統萎凋工藝</div>
        </div>
      </section>

      <!-- Contact & Socials -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32 fade-in-up" ref="contactRef">
        <div>
          <h2 class="text-3xl font-serif text-tea-800 mb-8 cursor-hover-target">造訪丘山</h2>
          <ul class="space-y-6 text-tea-700">
            <li class="flex items-center gap-4">
              <span class="w-10 h-10 rounded-full border border-tea-300 flex items-center justify-center text-tea-500">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              </span>
              <a href="tel:+886912345678" class="hover:text-tea-900 transition-colors cursor-hover-target">0912-345-678</a>
            </li>
            <li class="flex items-center gap-4">
               <span class="w-10 h-10 rounded-full border border-tea-300 flex items-center justify-center text-tea-500">
                 <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
               </span>
               <a href="#" class="hover:text-tea-900 transition-colors cursor-hover-target">@ruralitea_official</a>
            </li>
            <li class="flex items-center gap-4">
              <span class="w-10 h-10 rounded-full border border-tea-300 flex items-center justify-center text-tea-500">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.596 0 0 .596 0 1.325v21.351C0 23.403.596 24 1.325 24h11.495v-9.294H9.69a.006.006 0 010 0v-3.622a.006.006 0 01.006-.006h3.125V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.633h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.324V1.325C24 .596 23.404 0 22.675 0z"/></svg>
              </span>
              <a href="#" class="hover:text-tea-900 transition-colors cursor-hover-target">丘山茶坊 Ruralitea</a>
            </li>
          </ul>
        </div>
        
        <!-- Google Map Responsive Embed -->
        <div class="h-64 md:h-96 rounded-2xl overflow-hidden shadow-lg border border-tea-200 cursor-hover-target relative">
          <!-- Grayscale filter wrapper to match aesthetic -->
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116348.6830501625!2d120.892019777977!3d23.874136209867087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3468d6fcc4ab8ab9%3A0x6d9051fb3e75e9f8!2sNantou%20County%2C%20Taiwan!5e0!3m2!1sen!2sus!4v1714400000000!5m2!1sen!2sus" 
            class="w-full h-full grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700 pointer-events-none" 
            style="border:0;" 
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
      
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const pageRef = ref(null);
const storyRef = ref(null);
const img1Ref = ref(null);
const img2Ref = ref(null);
const contactRef = ref(null);

// Custom Cursor State
const mouseX = ref(-100);
const mouseY = ref(-100);
const trailX = ref(-100);
const trailY = ref(-100);
const isHovering = ref(false);
const cursorHidden = ref(true);

let currentTrailX = -100;
let currentTrailY = -100;
let animationFrameId = null;
let observer = null;

// Cursor Animation loop (Lerp)
const updateCursorTrail = () => {
  currentTrailX += (mouseX.value - currentTrailX) * 0.15;
  currentTrailY += (mouseY.value - currentTrailY) * 0.15;
  trailX.value = currentTrailX;
  trailY.value = currentTrailY;
  animationFrameId = requestAnimationFrame(updateCursorTrail);
};

const onMouseMove = (e) => {
  if (cursorHidden.value) cursorHidden.value = false;
  mouseX.value = e.clientX;
  mouseY.value = e.clientY;
};

const onMouseLeave = () => {
  cursorHidden.value = true;
};

const onMouseEnter = () => {
  cursorHidden.value = false;
};

onMounted(() => {
  // Cursor setup
  if (pageRef.value) {
    pageRef.value.addEventListener('mousemove', onMouseMove);
    pageRef.value.addEventListener('mouseleave', onMouseLeave);
    pageRef.value.addEventListener('mouseenter', onMouseEnter);
    
    // Attach hover listeners to specific classes
    const hoverTargets = pageRef.value.querySelectorAll('.cursor-hover-target');
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => isHovering.value = true);
      el.addEventListener('mouseleave', () => isHovering.value = false);
    });
  }

  animationFrameId = requestAnimationFrame(updateCursorTrail);

  // Scroll Reveal Observer
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  if (storyRef.value) observer.observe(storyRef.value);
  if (img1Ref.value) observer.observe(img1Ref.value);
  if (img2Ref.value) observer.observe(img2Ref.value);
  if (contactRef.value) observer.observe(contactRef.value);
});

onUnmounted(() => {
  if (pageRef.value) {
    pageRef.value.removeEventListener('mousemove', onMouseMove);
    pageRef.value.removeEventListener('mouseleave', onMouseLeave);
    pageRef.value.removeEventListener('mouseenter', onMouseEnter);
    
    const hoverTargets = pageRef.value.querySelectorAll('.cursor-hover-target');
    hoverTargets.forEach((el) => {
      el.removeEventListener('mouseenter', () => isHovering.value = true);
      el.removeEventListener('mouseleave', () => isHovering.value = false);
    });
  }
  
  if (animationFrameId) cancelAnimationFrame(animationFrameId);
  if (observer) observer.disconnect();
});
</script>

<style scoped>
/* Ensure custom cursor ignores native pointer events, but keep it on main container */
.cursor-none {
  cursor: none !important;
}
.cursor-none a,
.cursor-none button,
.cursor-none iframe {
  cursor: none !important;
}

/* Base style for fade-in-up to ensure it doesn't leak out of the scope if needed */
.fade-in-up {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}
.fade-in-up.visible {
  opacity: 1;
  transform: translateY(0);
}
</style>
