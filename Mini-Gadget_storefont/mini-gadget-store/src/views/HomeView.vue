<script setup>
import { ref, computed } from 'vue'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard.vue'
import ProductQuickView from '../components/ProductQuickView.vue'

const search = ref('')
const selectedCategory = ref('All')
const maxPrice = ref(2000)
const selectedProduct = ref(null)

const categories = ['All', 'Phones', 'Laptops', 'Headphones', 'Accessories']

const filteredProducts = computed(() => {
  return products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.value.toLowerCase())

    const matchesCategory =
      selectedCategory.value === 'All' ||
      product.category === selectedCategory.value

    const matchesPrice = product.price <= maxPrice.value

    return matchesSearch && matchesCategory && matchesPrice
  })
})
</script>

<template>
  <main>
    <section class="bg-[#101827] text-white px-6 md:px-16 py-20 md:py-28">
      <div class="max-w-3xl">
        <p class="text-blue-400 uppercase tracking-[0.3em] text-xs font-semibold">
          Technology, redefined
        </p>

        <h1 class="font-display text-5xl md:text-7xl font-bold mt-6 leading-tight">
          Find your next
          <span class="text-blue-400">favorite</span>
          gadget.
        </h1>

        <p class="text-gray-400 mt-6 max-w-lg leading-7">
          Discover carefully selected tech essentials designed to make
          everyday life better.
        </p>

        <a
          href="#products"
          class="inline-block bg-blue-600 hover:bg-blue-500 px-7 py-3 rounded-full mt-8 text-sm font-semibold transition"
        >
          Explore collection
        </a>
      </div>
    </section>

    <section id="products" class="px-6 md:px-16 py-16">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p class="text-blue-600 text-xs uppercase tracking-widest font-bold">
            Our collection
          </p>
          <h2 class="font-display text-3xl md:text-4xl font-bold mt-2">
            Explore products
          </h2>
        </div>

        <input
          v-model="search"
          type="text"
          placeholder="Search gadgets..."
          class="border border-gray-200 rounded-full px-5 py-3 w-full md:w-72 outline-none focus:border-blue-500"
        />
      </div>

      <div class="flex flex-wrap gap-3 mb-8">
        <button
          v-for="category in categories"
          :key="category"
          @click="selectedCategory = category"
          class="px-5 py-2 rounded-full text-sm transition"
          :class="selectedCategory === category
            ? 'bg-black text-white'
            : 'bg-white text-gray-600 hover:bg-gray-200'"
        >
          {{ category }}
        </button>
      </div>

      <div class="mb-8 flex items-center gap-4">
        <label class="text-sm text-gray-500">Maximum price:</label>
        <input
          v-model.number="maxPrice"
          type="range"
          min="100"
          max="2000"
          step="50"
          class="w-40 accent-blue-600"
        />
        <span class="text-sm font-semibold">${{ maxPrice }}</span>
      </div>

      <div
        v-if="filteredProducts.length"
        class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          @quick-view="selectedProduct = $event"
        />
      </div>

      <p v-else class="text-center text-gray-500 py-16">
        No products found. Try changing your filters.
      </p>
    </section>

    <ProductQuickView
      :product="selectedProduct"
      @close="selectedProduct = null"
    />
  </main>
</template>