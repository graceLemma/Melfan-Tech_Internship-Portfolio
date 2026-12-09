import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: JSON.parse(localStorage.getItem('gadget-cart') || '[]'),
  }),

  getters: {
    totalItems: (state) =>
      state.items.reduce((total, item) => total + item.quantity, 0),

    subtotal: (state) =>
      state.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      ),
  },

  actions: {
    saveCart() {
      localStorage.setItem('gadget-cart', JSON.stringify(this.items))
    },

    addToCart(product) {
      const existingItem = this.items.find(
        (item) => item.id === product.id,
      )

      if (existingItem) {
        existingItem.quantity++
      } else {
        this.items.push({ ...product, quantity: 1 })
      }

      this.saveCart()
    },

    removeFromCart(id) {
      this.items = this.items.filter((item) => item.id !== id)
      this.saveCart()
    },

    updateQuantity(id, quantity) {
      const item = this.items.find((item) => item.id === id)

      if (item && quantity >= 1) {
        item.quantity = quantity
      }

      this.saveCart()
    },

    clearCart() {
      this.items = []
      this.saveCart()
    },
  },
})