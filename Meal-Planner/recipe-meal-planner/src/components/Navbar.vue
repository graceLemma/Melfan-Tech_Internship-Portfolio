<template>
  <nav class="navbar">
    <router-link to="/" class="logo">🍃 RecipeBook</router-link>

    <div class="nav-links">
      <router-link to="/">Home</router-link>
      <router-link to="/favorites">Favorites</router-link>
      <router-link to="/planner">Meal Planner</router-link>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 8%;
  background: white;
}

.logo {
  font-size: 23px;
  font-weight: bold;
  color: #244b38;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 30px;
}

.nav-links a {
  text-decoration: none;
  color: #555;
  font-weight: 500;
}

.nav-links a.router-link-active {
  color: #2d704d;
}
</style>