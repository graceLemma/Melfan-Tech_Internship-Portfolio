<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
</script>

<template>
  <main class="px-6 md:px-16 py-16 min-h-screen">
    <h1 class="font-display text-4xl font-bold mb-10">Your Cart</h1>

    <div v-if="cart.items.length" class="grid lg:grid-cols-3 gap-10">
      <div class="lg:col-span-2 space-y-5">
        <div
          v-for="item in cart.items"
          :key="item.id"
          class="bg-white rounded-2xl p-5 flex flex-col sm:flex-row gap-5 items-center"
        >
          <img
            :src="item.image"
            :alt="item.name"
            class="w-28 h-28 object-cover rounded-xl"
          />

          <div class="flex-1 text-center sm:text-left">
            <h3 class="font-semibold text-lg">{{ item.name }}</h3>
            <p class="text-gray-500">${{ item.price }}</p>
          </div>

          <div class="flex items-center gap-3">
            <button
              @click="cart.updateQuantity(item.id, item.quantity - 1)"
              class="w-8 h-8 bg-gray-100 rounded-full"
            >
              −
            </button>

            <span>{{ item.quantity }}</span>

            <button
              @click="cart.updateQuantity(item.id, item.quantity + 1)"
              class="w-8 h-8 bg-gray-100 rounded-full"
            >
              +
            </button>
          </div>

          <button
            @click="cart.removeFromCart(item.id)"
            class="text-red-500 text-sm"
          >
            Remove
          </button>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-7 h-fit">
        <h2 class="font-display text-xl font-bold mb-6">Order summary</h2>

        <div class="flex justify-between mb-4 text-gray-500">
          <span>Items</span>
          <span>{{ cart.totalItems }}</span>
        </div>

        <div class="flex justify-between border-t pt-5 font-bold text-lg">
          <span>Subtotal</span>
          <span>${{ cart.subtotal.toFixed(2) }}</span>
        </div>

        <RouterLink
          to="/checkout"
          class="block text-center bg-blue-600 text-white rounded-full py-3 mt-7 hover:bg-blue-700"
        >
          Proceed to checkout
        </RouterLink>
      </div>
    </div>

    <div v-else class="text-center py-20">
      <p class="text-5xl mb-5">🛍️</p>
      <h2 class="font-display text-2xl font-bold">Your cart is empty</h2>
      <p class="text-gray-500 mt-3">Looks like you haven't added anything yet.</p>

      <RouterLink
        to="/"
        class="inline-block bg-black text-white rounded-full px-7 py-3 mt-6"
      >
        Start shopping
      </RouterLink>
    </div>
  </main>
</template>