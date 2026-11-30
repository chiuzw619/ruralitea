<template>
  <div 
    class="fade-in-up py-20 px-6 md:px-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-24"
    :class="index % 2 === 1 ? 'md:flex-row-reverse' : ''"
    ref="sectionRef"
  >
    <!-- Visual Image Side -->
    <div class="w-full md:w-1/2 flex-shrink-0 relative group">
      <div class="aspect-[4/5] bg-tea-100 rounded-2xl overflow-hidden shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.02] relative">
        <img :src="product.image" :alt="product.name" class="absolute inset-0 w-full h-full object-cover">
        <div class="absolute inset-0 bg-black/10"></div> <!-- subtle overlay for depth -->
        <div class="absolute inset-0 bg-white/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
           <span class="text-white font-serif text-3xl tracking-widest drop-shadow-md">品茗</span>
        </div>
      </div>
    </div>

    <!-- Story & Purchase Side -->
    <div class="w-full md:w-1/2 flex flex-col justify-center">
      <div class="mb-2 font-medium tracking-widest text-sm" :class="theme === 'dark' ? 'text-tea-400' : 'text-tea-500'">
        — {{ product.type === 'leaf' ? '特選茶葉' : (product.type === 'gift' ? '年節推薦' : '精選茶包') }}
      </div>
      <h2 class="text-4xl md:text-5xl font-serif mb-6 transition-colors duration-300" :class="theme === 'dark' ? 'text-tea-100' : 'text-tea-800'">
        {{ product.name }}
      </h2>
      <p class="leading-relaxed mb-10 text-lg transition-colors duration-300" :class="theme === 'dark' ? 'text-tea-300' : 'text-tea-600'">
        {{ product.description }}
      </p>

      <!-- Variants Selection -->
      <div class="mb-6">
        <label class="block text-sm font-medium tracking-wider mb-2 transition-colors" :class="theme === 'dark' ? 'text-tea-300' : 'text-tea-700'">
          請選擇規格與容量：
        </label>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            v-for="variant in product.variants"
            :key="variant.id"
            @click="selectedVariant = variant"
            class="py-3 px-2 border rounded-lg text-sm transition-all duration-300"
            :class="[
              selectedVariant.id === variant.id 
                ? 'border-tea-600 bg-tea-600 text-white shadow-md' 
                : (theme === 'dark' 
                   ? 'border-tea-700 text-tea-200 bg-tea-900/50 hover:bg-tea-800/80 hover:border-tea-500' 
                   : 'border-tea-200 text-tea-800 bg-white hover:bg-tea-100 hover:border-tea-400')
            ]"
          >
            <div class="font-medium">{{ variant.weight }}</div>
            <div class="text-xs mt-1" :class="selectedVariant.id === variant.id ? 'text-tea-100' : (theme === 'dark' ? 'text-tea-400' : 'text-tea-500')">
              NT$ {{ variant.price }}
            </div>
          </button>
        </div>
      </div>

      <!-- Extra Service -->
      <template v-if="product.type !== 'gift'">
        <div 
          class="flex items-center mb-6 p-4 rounded-lg shadow-sm border transition-colors"
          :class="theme === 'dark' ? 'bg-[#262420] border-tea-800/50' : 'bg-white border-tea-100'"
        >
          <input 
            type="checkbox" 
            :id="`giftbag-${product.id}`" 
            v-model="requireGiftBag" 
            class="w-5 h-5 text-tea-600 border-tea-300 rounded focus:ring-tea-500 cursor-pointer"
          />
          <label :for="`giftbag-${product.id}`" class="ml-3 cursor-pointer flex-1" :class="theme === 'dark' ? 'text-tea-200' : 'text-tea-800'">
            <span class="block font-medium">加購包裝提袋 (+NT$ {{ giftBagPrice }})</span>
            <span class="block text-xs mt-1" :class="theme === 'dark' ? 'text-tea-400' : 'text-tea-500'" v-if="product.type === 'leaf'">
              滿5斤即可免費獲贈對應提袋
            </span>
          </label>
        </div>
      </template>
      <template v-else>
        <div 
          class="flex items-center mb-6 p-4 rounded-lg shadow-sm border transition-colors opacity-80"
          :class="theme === 'dark' ? 'bg-[#262420] border-tea-800/50' : 'bg-tea-50/50 border-tea-200'"
        >
          <svg class="w-5 h-5 mr-3" :class="theme === 'dark' ? 'text-tea-400' : 'text-tea-500'" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span class="text-sm font-medium" :class="theme === 'dark' ? 'text-tea-300' : 'text-tea-700'">此禮盒已內附精美專屬提袋，無須另外加購。</span>
        </div>
      </template>

      <!-- Customization Expandable Area -->
      <div class="mb-8">
        <button 
          @click="showRemarks = !showRemarks" 
          class="flex items-center gap-2 text-sm font-medium tracking-wide transition-colors"
          :class="theme === 'dark' ? 'text-tea-300 hover:text-tea-100' : 'text-tea-600 hover:text-tea-900'"
        >
          <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-90': showRemarks }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
          <span v-if="!showRemarks">新增客製化備註 (用途、包裝風格等...)</span>
          <span v-else>收起備註選項</span>
        </button>

        <div 
          class="overflow-hidden transition-all duration-500 ease-in-out"
          :class="showRemarks ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'"
        >
          <div class="p-4 rounded-lg border" :class="theme === 'dark' ? 'bg-[#2a2622] border-tea-800/80 text-tea-200' : 'bg-[#fafaf7] border-tea-100 text-tea-800'">
            
            <!-- Quick Tags -->
            <div class="mb-4">
              <div class="text-xs mb-2 opacity-70">快捷加入標籤：</div>
              <div class="flex flex-wrap gap-2">
                <button 
                  v-for="tag in ['送禮用', '自家品茗', '商務贈送', '喜慶紅', '簡約青', '文青風']" 
                  :key="tag"
                  @click="addTag(tag)"
                  class="text-xs px-2 py-1 border rounded opacity-80 hover:opacity-100 transition-opacity"
                  :class="theme === 'dark' ? 'border-tea-600 hover:bg-tea-800' : 'border-tea-300 hover:bg-tea-200'"
                >
                  + {{ tag }}
                </button>
              </div>
            </div>

            <textarea 
              v-model="orderRemarks" 
              rows="3" 
              placeholder="請在此輸入您的需求備註..."
              class="w-full p-3 text-sm rounded bg-transparent border focus:ring-1 outline-none transition-colors"
              :class="theme === 'dark' ? 'border-tea-700 focus:border-tea-400 focus:ring-tea-400 placeholder-tea-600' : 'border-tea-300 focus:border-tea-500 focus:ring-tea-500 placeholder-tea-400'"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- Action -->
      <button 
        @click="handleAddToCart"
        class="w-full md:w-auto px-10 py-4 rounded-xl shadow-lg transition-transform duration-300 transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
        :class="theme === 'dark' ? 'bg-tea-200 text-tea-900 hover:bg-white' : 'bg-tea-800 text-white hover:bg-tea-900'"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
        <span>加入茶簍</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useCart } from '../composables/useCart';
import { GIFT_BAG_PRICE } from '../data/mockData';

const props = defineProps({
  product: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    required: true
  },
  theme: {
    type: String,
    default: 'light' // 'light' or 'dark'
  }
});

const { addToCart } = useCart();
const sectionRef = ref(null);
const selectedVariant = ref(props.product.variants[0]);
const requireGiftBag = ref(false);
const showRemarks = ref(false);
const orderRemarks = ref('');
const giftBagPrice = GIFT_BAG_PRICE;

let observer = null;

const addTag = (tag) => {
  const formattedTag = `[${tag}]`;
  if (!orderRemarks.value.includes(formattedTag)) {
    orderRemarks.value = orderRemarks.value ? `${orderRemarks.value} ${formattedTag}` : formattedTag;
  }
};

// Re-select variant if product variants change (preventing stale selected variant)
watch(() => props.product, (newVal) => {
  selectedVariant.value = newVal.variants[0];
});

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  if (sectionRef.value) {
    observer.observe(sectionRef.value);
  }
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});

const handleAddToCart = () => {
  addToCart(props.product, selectedVariant.value, requireGiftBag.value, orderRemarks.value);
  
  // Reset fields after adding
  requireGiftBag.value = false;
  orderRemarks.value = '';
  showRemarks.value = false; // Add-on: close the accordion for better UX
};
</script>
