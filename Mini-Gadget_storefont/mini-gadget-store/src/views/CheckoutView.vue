<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
const router = useRouter()

const name = ref('')
const email = ref('')
const address = ref('')
const success = ref(false)

function placeOrder() {
  if (!name.value.trim() || !email.value.trim() || !address.value.trim()) {
    alert('Please fill in all fields.')
    return
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    alert('Please enter a valid email address.')
    return
  }

  success.value = true
  cart.clearCart()
}

function returnHome() {
  router.push('/')
}
</script>

<template>
  <main class="px-6 py-16 max-w-2xl mx-auto min-h-screen">
    <div v-if="success" class="bg-white rounded-2xl p-10 text-center">
      <p class="text-5xl">✓</p>
      <h1 class="font-display text-3xl font-bold mt-5">Order received!</h1>
      <p class="text-gray-500 mt-3">
        Thank you for shopping with GadgetLab.
      </p>

      <button
        @click="returnHome"
        class="bg-black text-white rounded-full px-8 py-3 mt-7"
      >
        Back to shop
      </button>
    </div>

    <div v-else>
      <h1 class="font-display text-4xl font-bold">Checkout</h1>
      <p class="text-gray-500 mt-2 mb-8">
        Complete your details to place your order.
      </p>

      <form
        @submit.prevent="placeOrder"
        class="bg-white rounded-2xl p-7 space-y-5"
      >
        <div>
          <label class="block text-sm font-medium mb-2">Full name</label>
          <input
            v-model="name"
            type="text"
            class="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-blue-500"
            placeholder="Your name"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-2">Email address</label>
          <input
            v-model="email"
            type="email"
            class="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-blue-500"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-2">Delivery address</label>
          <textarea
            v-model="address"
            rows="3"
            class="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-blue-500"
            placeholder="Enter your address"
          ></textarea>
        </div>

        <div class="border-t pt-5 flex justify-between font-bold">
          <span>Total</span>
          <span>${{ cart.subtotal.toFixed(2) }}</span>
        </div>

        <button
          type="submit"
          :disabled="!cart.items.length"
          class="w-full bg-blue-600 text-white rounded-full py-3 hover:bg-blue-700 disabled:bg-gray-300"
        >
          Place order
        </button>
      </form>
    </div>
  </main>
</template>