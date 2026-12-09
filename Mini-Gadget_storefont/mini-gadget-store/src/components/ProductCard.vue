<script setup>
import { useCartStore } from '../stores/cart'

defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['quick-view'])
const cart = useCartStore()
</script>

<template>
  <div class="bg-white rounded-2xl overflow-hidden group border border-gray-100 hover:shadow-xl transition duration-300">
    <div class="relative bg-gray-100 h-60 overflow-hidden">
      <img
        :src="product.image"
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
      />

      <span
        v-if="product.badge"
        class="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 rounded-full"
      >
        {{ product.badge }}
      </span>
    </div>

    <div class="p-5">
      <p class="text-xs text-gray-400 uppercase tracking-wider">
        {{ product.category }}
      </p>

      <h3 class="font-display text-lg font-semibold mt-2">
        {{ product.name }}
      </h3>

      <div class="flex items-center justify-between mt-5">
        <span class="font-bold text-lg">${{ product.price }}</span>

        <button
          @click="cart.addToCart(product)"
          class="bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-blue-600 transition"
        >
          Add to cart
        </button>
      </div>

      <button
        @click="emit('quick-view', product)"
        class="text-sm text-gray-500 hover:text-blue-600 mt-4"
      >
        Quick view →
      </button>
    </div>
  </div>
</template>