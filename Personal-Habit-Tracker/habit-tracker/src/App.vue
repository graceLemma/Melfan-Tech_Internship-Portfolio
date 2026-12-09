<script setup>
import { ref, computed, watch } from "vue";

import TaskForm from "./components/TaskForm.vue";
import TaskList from "./components/TaskList.vue";

// Load saved tasks
const tasks = ref(
  JSON.parse(localStorage.getItem("tasks")) || []
);

const filter = ref("All");

// Save changes automatically
watch(
  tasks,
  (newTasks) => {
    localStorage.setItem("tasks", JSON.stringify(newTasks));
  },
  { deep: true }
);

// Add task
function addTask(title) {
  tasks.value.push({
    id: Date.now(),
    title,
    completed: false
  });
}

// Toggle completion
function toggleTask(id) {
  const task = tasks.value.find(task => task.id === id);

  if (task) {
    task.completed = !task.completed;
  }
}

// Delete task
function deleteTask(id) {
  tasks.value = tasks.value.filter(task => task.id !== id);
}

// Filter tasks
const filteredTasks = computed(() => {
  if (filter.value === "Active") {
    return tasks.value.filter(task => !task.completed);
  }

  if (filter.value === "Completed") {
    return tasks.value.filter(task => task.completed);
  }

  return tasks.value;
});

// Statistics
const completedCount = computed(() =>
  tasks.value.filter(task => task.completed).length
);

const progress = computed(() => {
  if (!tasks.value.length) return 0;

  return Math.round(
    (completedCount.value / tasks.value.length) * 100
  );
});
</script>

<template>
  <main class="container">

    <header>
      <h1>Daily Tracker 🌿</h1>
      <p>Build better habits, one day at a time.</p>
    </header>

    <section class="stats">

      <div class="stat-card">
        <h2>{{ tasks.length }}</h2>
        <p>Total Tasks</p>
      </div>

      <div class="stat-card">
        <h2>{{ tasks.length - completedCount }}</h2>
        <p>Remaining</p>
      </div>

      <div class="stat-card">
        <h2>{{ completedCount }}</h2>
        <p>Completed</p>
      </div>

    </section>

    <section class="progress-section">
      <div class="progress-heading">
        <h3>Daily Progress</h3>
        <span>{{ progress }}%</span>
      </div>

      <div class="progress-bar">
        <div
          class="progress-fill"
          :style="{ width: progress + '%' }"
        ></div>
      </div>
    </section>

    <TaskForm @add-task="addTask" />

    <TaskList
      :tasks="filteredTasks"
      v-model:filter="filter"
      @toggle-task="toggleTask"
      @delete-task="deleteTask"
    />

  </main>
</template>