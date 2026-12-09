<script setup>
import { ref, watch } from "vue";
import { recipes } from "../data/recipes";

const days = [
  "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday", "Sunday"
];

const mealPlan = ref(
  JSON.parse(localStorage.getItem("mealPlan")) || {}
);

watch(
  mealPlan,
  value => {
    localStorage.setItem("mealPlan", JSON.stringify(value));
  },
  { deep: true }
);
</script>

<template>
  <main class="container">
    <h1>Weekly Meal Planner 📅</h1>
    <p>Plan your meals for the entire week.</p>

    <div class="planner">
      <div v-for="day in days" :key="day" class="day-card">
        <h3>{{ day }}</h3>

        <select v-model="mealPlan[day]">
          <option value="">Choose a recipe</option>

          <option
            v-for="recipe in recipes"
            :key="recipe.id"
            :value="recipe.name"
          >
            {{ recipe.name }}
          </option>
        </select>

        <p v-if="mealPlan[day]">
          🍽️ {{ mealPlan[day] }}
        </p>
      </div>
    </div>
  </main>
</template>

<style scoped>
.container {
  padding: 40px 8%;
}

.planner {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-top: 30px;
}

.day-card {
  background: white;
  padding: 22px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.06);
}

select {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
</style>