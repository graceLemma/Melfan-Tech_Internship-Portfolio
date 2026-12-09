<script setup>
defineProps({
  recipe: Object,
  isFavorite: Boolean
});

defineEmits(["toggle-favorite"]);
</script>

<template>
  <div class="recipe-card">
    <img :src="recipe.image" :alt="recipe.name" />

    <div class="card-content">
      <span class="category">{{ recipe.category }}</span>

      <h3>{{ recipe.name }}</h3>

      <p>⏱ {{ recipe.time }}</p>

      <button @click="$emit('toggle-favorite', recipe.id)">
        {{ isFavorite ? "❤️ Saved" : "🤍 Add to Favorites" }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.recipe-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.06);
}

.recipe-card img {
  width: 100%;
  height: 190px;
  object-fit: cover;
}

.card-content {
  padding: 18px;
}

.category {
  color: #48805d;
  font-size: 13px;
  font-weight: bold;
}

.card-content h3 {
  margin: 10px 0;
}

.card-content p {
  color: #777;
}

button {
  width: 100%;
  padding: 11px;
  background: #28583e;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>