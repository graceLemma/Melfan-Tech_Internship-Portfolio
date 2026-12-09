<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
</script>

<template>
  <nav class="flex items-center justify-between px-6 md:px-16 py-5 bg-white border-b border-gray-100">
    <RouterLink to="/" class="font-display text-2xl font-bold tracking-tight">
      GADGET<span class="text-blue-600">LAB.</span>
    </RouterLink>

    <div class="flex items-center gap-6 text-sm font-medium">
      <RouterLink to="/" class="hover:text-blue-600">Shop</RouterLink>

      <RouterLink to="/cart" class="relative hover:text-blue-600">
        Cart
        <span class="ml-1 bg-blue-600 text-white rounded-full px-2 py-1 text-xs">
          {{ cart.totalItems }}
        </span>
      </RouterLink>
    </div>
  </nav>
</template>