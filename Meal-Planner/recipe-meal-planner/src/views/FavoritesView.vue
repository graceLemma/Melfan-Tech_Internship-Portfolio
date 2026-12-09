<script setup>
import { ref } from "vue";
import { recipes } from "../data/recipes";
import RecipeCard from "../components/RecipeCard.vue";

const favorites = ref(
  JSON.parse(localStorage.getItem("favorites")) || []
);

const favoriteRecipes = recipes.filter(recipe =>
  favorites.value.includes(recipe.id)
);

function toggleFavorite(id) {
  favorites.value = favorites.value.filter(item => item !== id);

  localStorage.setItem("favorites", JSON.stringify(favorites.value));
}
</script>

<template>
  <main class="container">
    <h1>My Favorite Recipes ❤️</h1>

    <div class="recipe-grid">
      <RecipeCard
        v-for="recipe in favoriteRecipes"
        :key="recipe.id"
        :recipe="recipe"
        :is-favorite="true"
        @toggle-favorite="toggleFavorite"
      />
    </div>

    <p v-if="favoriteRecipes.length === 0">
      You haven't saved any recipes yet.
    </p>
  </main>
</template>

<style scoped>
.container {
  padding: 40px 8%;
}

.recipe-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 25px;
  margin-top: 30px;
}
</style>