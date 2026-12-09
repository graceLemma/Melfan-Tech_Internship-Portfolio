<script setup>
import TaskItem from "./TaskItem.vue";

defineProps({
  tasks: Array,
  filter: String
});

defineEmits(["toggle-task", "delete-task", "update:filter"]);
</script>

<template>
  <section class="task-section">

    <div class="filters">
      <button
        v-for="option in ['All', 'Active', 'Completed']"
        :key="option"
        @click="$emit('update:filter', option)"
        :class="{ active: filter === option }"
      >
        {{ option }}
      </button>
    </div>

    <div v-if="tasks.length">
      <TaskItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @toggle-task="$emit('toggle-task', $event)"
        @delete-task="$emit('delete-task', $event)"
      />
    </div>

    <div v-else class="empty">
      <h3>Nothing here yet! 🌱</h3>
      <p>Add a task or try another filter.</p>
    </div>

  </section>
</template>

<style scoped>
.filters {
  display: flex;
  gap: 12px;
  margin: 30px 0 20px;
}

.filters button {
  padding: 10px 20px;
  border: 1px solid #e8e8df;
  border-radius: 9px;
  background: white;
  color: #777;
  cursor: pointer;
  transition: 0.2s;
}

.filters button.active {
  background: #28583e;
  color: white;
  border-color: #28583e;
}

.empty {
  text-align: center;
  padding: 65px 20px;
  background: white;
  border-radius: 16px;
  color: #777;
}

.empty h3 {
  color: #28583e;
  margin-bottom: 10px;
}
</style>