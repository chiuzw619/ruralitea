import { reactive, computed } from 'vue';
import { GIFT_BAG_PRICE, SHIPPING_FEE } from '../data/mockData';

const state = reactive({
  items: [],
  isOpen: false
});

export function useCart() {
  const toggleCart = () => {
    state.isOpen = !state.isOpen;
  };

  const openCart = () => {
    state.isOpen = true;
  };

  const closeCart = () => {
    state.isOpen = false;
  };

  const addToCart = (product, variant, requireGiftBag = false, remarks = '') => {
    const existing = state.items.find(
      i => i.productId === product.id && i.variantId === variant.id && i.requireGiftBag === requireGiftBag && i.remarks === remarks
    );
    if (existing) {
      existing.quantity++;
    } else {
      state.items.push({
        productId: product.id,
        variantId: variant.id,
        name: product.name,
        type: product.type,
        weightLabel: variant.weight,
        weightInCatty: variant.weightInCatty,
        price: variant.price,
        quantity: 1,
        requireGiftBag,
        remarks
      });
    }
    openCart();
  };

  const updateQuantity = (index, delta) => {
    const item = state.items[index];
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
      state.items.splice(index, 1);
    }
  };

  const removeItem = (index) => {
    state.items.splice(index, 1);
  };

  // 1. Calculate total leaf weight
  const totalLeafWeight = computed(() => {
    return state.items.reduce((sum, item) => {
      if (item.type === 'leaf') {
        return sum + (item.weightInCatty * item.quantity);
      }
      return sum;
    }, 0);
  });

  // 2. Are they eligible for the 5-catty promotion?
  const isEligibleForPromotion = computed(() => totalLeafWeight.value >= 5);

  // 3. Subtotal (items only)
  const itemSubtotal = computed(() => {
    return state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  });

  // 4. Gift bag cost calculation
  const giftBagTotalCost = computed(() => {
    return state.items.reduce((sum, item) => {
      if (item.requireGiftBag) {
        return sum + (GIFT_BAG_PRICE * item.quantity);
      }
      return sum;
    }, 0);
  });

  // 5. Gift bag discount (If >= 5 catty, leaf items get free bags, or we just discount all bags. Let's discount all bags for simplicity and user delight)
  const giftBagDiscount = computed(() => {
    if (!isEligibleForPromotion.value) return 0;
    
    // Calculate how many bags are requested specifically for leaf products
    const leafBagCount = state.items.reduce((count, item) => {
      if (item.requireGiftBag && item.type === 'leaf') {
         return count + item.quantity;
      }
      return count;
    }, 0);
    
    return leafBagCount * GIFT_BAG_PRICE;
  });

  // 6. Shipping fee
  const currentShippingFee = computed(() => {
    if (state.items.length === 0) return 0;
    return isEligibleForPromotion.value ? 0 : SHIPPING_FEE;
  });

  // 7. Final Total
  const finalTotal = computed(() => {
    return itemSubtotal.value + giftBagTotalCost.value - giftBagDiscount.value + currentShippingFee.value;
  });

  const cartItemCount = computed(() => {
    return state.items.reduce((sum, item) => sum + item.quantity, 0);
  });

  return {
    cartState: state,
    toggleCart,
    openCart,
    closeCart,
    addToCart,
    updateQuantity,
    removeItem,
    totalLeafWeight,
    isEligibleForPromotion,
    itemSubtotal,
    giftBagTotalCost,
    giftBagDiscount,
    currentShippingFee,
    finalTotal,
    cartItemCount
  };
}
