<script setup>
import { ref, computed } from "vue";
import { recipes } from "../data/recipes";
import RecipeCard from "../components/RecipeCard.vue";
import SearchBar from "../components/searchBar.vue";

const search = ref("");
const category = ref("All");

const favorites = ref(
  JSON.parse(localStorage.getItem("favorites")) || []
);

const filteredRecipes = computed(() => {
  return recipes.filter(recipe => {
    const matchesSearch =
      recipe.name.toLowerCase().includes(search.value.toLowerCase()) ||
      recipe.ingredients.some(ingredient =>
        ingredient.toLowerCase().includes(search.value.toLowerCase())
      );

    const matchesCategory =
      category.value === "All" ||
      recipe.category === category.value;

    return matchesSearch && matchesCategory;
  });
});

function toggleFavorite(id) {
  if (favorites.value.includes(id)) {
    favorites.value = favorites.value.filter(item => item !== id);
  } else {
    favorites.value.push(id);
  }

  localStorage.setItem("favorites", JSON.stringify(favorites.value));
}
</script>

<template>
  <main class="container">

    <section class="hero">
      <h1>Discover Delicious Recipes</h1>
      <p>Find inspiration for your next delicious meal.</p>
    </section>

    <SearchBar
      v-model:search="search"
      v-model:category="category"
    />

    <h2>Explore Recipes</h2>

    <div class="recipe-grid">
      <RecipeCard
        v-for="recipe in filteredRecipes"
        :key="recipe.id"
        :recipe="recipe"
        :is-favorite="favorites.includes(recipe.id)"
        @toggle-favorite="toggleFavorite"
      />
    </div>

    <p v-if="filteredRecipes.length === 0">
      No recipes found. Try another search!
    </p>

  </main>
</template>

<style scoped>
.container {
  padding: 30px 8%;
}

.hero {
  background: #e8f0e8;
  padding: 65px 35px;
  border-radius: 18px;
  text-align: center;
}

.hero h1 {
  font-size: 38px;
  color: #244b38;
}

.hero p {
  color: #666;
}

.recipe-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 25px;
  margin-top: 25px;
}
</style>