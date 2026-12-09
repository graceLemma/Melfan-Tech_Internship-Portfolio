<script setup>
import { useCartStore } from '../stores/cart'

defineProps({
  product: Object,
})

const emit = defineEmits(['close'])
const cart = useCartStore()
</script>

<template>
  <div
    v-if="product"
    class="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
    @click.self="emit('close')"
  >
    <div class="bg-white rounded-2xl max-w-2xl w-full overflow-hidden grid md:grid-cols-2">
      <img
        :src="product.image"
        :alt="product.name"
        class="w-full h-64 md:h-full object-cover"
      />

      <div class="p-7 flex flex-col justify-center">
        <button
          @click="emit('close')"
          class="self-end text-gray-400 hover:text-black text-xl"
        >
          ✕
        </button>

        <p class="text-xs uppercase tracking-widest text-gray-400 mt-4">
          {{ product.category }}
        </p>

        <h2 class="font-display text-2xl font-bold mt-2">
          {{ product.name }}
        </h2>

        <p class="text-gray-500 text-sm mt-4 leading-6">
          {{ product.description }}
        </p>

        <p class="text-2xl font-bold mt-6">${{ product.price }}</p>

        <button
          @click="cart.addToCart(product); emit('close')"
          class="bg-black text-white rounded-full py-3 mt-6 hover:bg-blue-600 transition"
        >
          Add to cart
        </button>
      </div>
    </div>
  </div>
</template>