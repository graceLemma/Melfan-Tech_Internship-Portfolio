<script setup>
defineProps({
  search: String,
  category: String
});

defineEmits(["update:search", "update:category"]);
</script>

<template>
  <div class="search-section">
    <input
      :value="search"
      @input="$emit('update:search', $event.target.value)"
      placeholder="Search recipes or ingredients..."
    />

    <select
      :value="category"
      @change="$emit('update:category', $event.target.value)"
    >
      <option value="All">All Categories</option>
      <option value="Breakfast">Breakfast</option>
      <option value="Lunch">Lunch</option>
      <option value="Dinner">Dinner</option>
      <option value="Dessert">Dessert</option>
    </select>
  </div>
</template>

<style scoped>
.search-section {
  display: flex;
  gap: 15px;
  margin: 30px 0;
}

input, select {
  padding: 14px;
  border: 1px solid #ddd;
  border-radius: 9px;
  font-size: 14px;
}

input {
  flex: 1;
}

select {
  min-width: 170px;
}
</style>