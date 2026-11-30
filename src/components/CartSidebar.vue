<template>
  <div>
    <!-- Backdrop overlay -->
    <transition name="fade">
      <div 
        v-if="cartState.isOpen" 
        class="fixed inset-0 bg-tea-900/40 backdrop-blur-sm z-40 transition-opacity"
        @click="closeCart"
      ></div>
    </transition>

    <!-- Off-canvas Cart Panel -->
    <transition name="slide">
      <div 
        v-if="cartState.isOpen" 
        class="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-tea-50 shadow-2xl z-50 flex flex-col transition-transform"
      >
        <!-- Header -->
        <div class="px-6 py-5 border-b border-tea-200 flex items-center justify-between bg-white text-tea-900">
          <h2 class="text-2xl font-serif flex items-center gap-2">
            <svg class="w-6 h-6 text-tea-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            您的茶簍
          </h2>
          <button @click="closeCart" class="text-tea-400 hover:text-tea-600 transition-colors bg-tea-50 hover:bg-tea-100 p-2 rounded-full">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <!-- Progress/Promotion Tracker -->
        <div class="px-6 py-4 bg-tea-800 text-white text-sm shadow-inner" v-if="cartState.items.length > 0">
          <div v-if="isEligibleForPromotion" class="flex items-center gap-2 text-tea-200">
            <svg class="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
            <span class="font-medium tracking-wider">已達成！購物車內所有茶葉皆享免運及免費提袋。</span>
          </div>
          <div v-else>
            <div class="flex justify-between mb-2">
              <span>滿額免運進度：茶葉滿 5 斤 (合 {{ (5 * 600).toLocaleString() }}g)</span>
              <span class="font-mono text-tea-200">{{ parseFloat(totalLeafWeight).toFixed(2) }} / 5 斤</span>
            </div>
            <div class="w-full bg-tea-900 rounded-full h-2 mt-1 overflow-hidden">
               <div class="bg-tea-300 h-2 rounded-full transition-all duration-500 ease-out" :style="{ width: `${Math.min(100, (totalLeafWeight / 5) * 100)}%` }"></div>
            </div>
            <div class="text-xs text-tea-300 mt-2 text-right">再買 {{ parseFloat(5 - totalLeafWeight).toFixed(2) }} 斤即可享免運及免費贈袋！</div>
          </div>
        </div>

        <!-- Cart Items -->
        <div class="flex-1 overflow-y-auto p-6 space-y-6">
          <div v-if="cartState.items.length === 0" class="flex flex-col items-center justify-center h-full text-tea-400 opacity-70">
            <svg class="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            <p class="tracking-widest">茶簍內尚無商品</p>
            <button @click="closeCart" class="mt-6 border border-tea-400 text-tea-600 px-6 py-2 rounded-full hover:bg-tea-100 transition-colors">去逛逛</button>
          </div>

          <div v-else class="space-y-4">
             <div v-for="(item, index) in cartState.items" :key="index" class="flex gap-4 p-4 bg-white rounded-xl shadow-sm border border-tea-100 relative group">
                <button @click="removeItem(index)" class="absolute top-3 right-3 text-tea-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
                <div class="w-16 h-16 bg-tea-50 rounded-lg flex items-center justify-center flex-shrink-0 text-tea-300">
                  <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M2 19V5A2 2 0 014 3H20A2 2 0 0122 5V19A2 2 0 0120 21H4A2 2 0 012 19ZM4 5V19H20V5H4Z" /></svg>
                </div>
                <div class="flex-1">
                  <h3 class="font-medium text-tea-900 leading-tight">{{ item.name }}</h3>
                  <div class="text-xs text-tea-500 mt-1 mb-1">{{ item.weightLabel }} <span v-if="item.requireGiftBag"> | 附提袋</span></div>
                  <div v-if="item.remarks" class="text-[10px] text-tea-600 bg-tea-50 p-1.5 rounded mb-2 leading-relaxed border border-tea-100">
                    備註：{{ item.remarks }}
                  </div>
                  <div class="text-xs mb-2" v-else></div>
                  <div class="flex items-center justify-between">
                    <div class="font-mono text-tea-700">NT$ {{ item.price }}</div>
                    <div class="flex items-center space-x-1 border border-tea-200 rounded text-sm bg-team-50">
                      <button @click="updateQuantity(index, -1)" class="w-6 h-6 flex items-center justify-center hover:bg-tea-200 transition-colors text-tea-600">-</button>
                      <span class="w-6 text-center font-medium">{{ item.quantity }}</span>
                      <button @click="updateQuantity(index, 1)" class="w-6 h-6 flex items-center justify-center hover:bg-tea-200 transition-colors text-tea-600">+</button>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>

        <!-- Footer / Checkout -->
        <div class="border-t border-tea-200 bg-white p-6 shadow-[0_-4px_15px_-3px_rgba(0,0,0,0.05)] text-tea-900" v-if="cartState.items.length > 0">
          <div class="space-y-3 mb-6 text-sm">
            <div class="flex justify-between">
              <span class="text-tea-500">商品小計</span>
              <span class="font-mono">NT$ {{ itemSubtotal.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between" v-if="giftBagTotalCost > 0">
              <span class="text-tea-500">提袋費用</span>
              <span class="font-mono">NT$ {{ giftBagTotalCost.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between text-green-600" v-if="giftBagDiscount > 0">
              <span>滿額贈提袋折抵</span>
              <span class="font-mono">- NT$ {{ giftBagDiscount.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-tea-500">運費</span>
              <span class="font-mono" :class="{ 'line-through opacity-50': isEligibleForPromotion }">NT$ 100</span>
            </div>
            <div class="flex justify-between text-green-600" v-if="isEligibleForPromotion">
              <span>滿 5 斤免運費</span>
              <span class="font-mono">- NT$ 100</span>
            </div>
          </div>
          
          <div class="flex justify-between items-end mb-6">
            <span class="font-medium text-lg">總計</span>
            <span class="text-3xl font-serif text-tea-800 tracking-tight">NT$ {{ finalTotal.toLocaleString() }}</span>
          </div>

          <button class="w-full bg-tea-800 hover:bg-tea-900 text-white py-4 rounded-xl shadow-lg transition-transform duration-300 hover:scale-[1.02] text-lg tracking-widest font-medium">
            前往結帳
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { useCart } from '../composables/useCart';

const { 
  cartState, 
  closeCart, 
  removeItem, 
  updateQuantity, 
  totalLeafWeight,
  isEligibleForPromotion,
  itemSubtotal,
  giftBagTotalCost,
  giftBagDiscount,
  finalTotal 
} = useCart();
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.slide-enter-active, .slide-leave-active {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-enter-from, .slide-leave-to {
  transform: translateX(100%);
}
</style>
