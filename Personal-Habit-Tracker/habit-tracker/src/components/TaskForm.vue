<script setup>
import { ref } from "vue";

const newTask = ref("");

const emit = defineEmits(["add-task"]);

function addTask() {
  if (!newTask.value.trim()) return;

  emit("add-task", newTask.value.trim());

  newTask.value = "";
}
</script>

<template>
  <form @submit.prevent="addTask" class="task-form">
    <input
      v-model="newTask"
      type="text"
      placeholder="What do you want to accomplish today?"
    />

    <button type="submit">+ Add Task</button>
  </form>
</template>

<style scoped>
.task-form {
  display: flex;
  gap: 12px;
  margin: 30px 0;
}

input {
  flex: 1;
  padding: 17px;
  background: white;
  border: 1px solid #e8e8df;
  border-radius: 12px;
  outline: none;
  font-size: 14px;
}

input:focus {
  border-color: #397653;
  box-shadow: 0 0 0 3px rgba(57, 118, 83, 0.08);
}

button {
  padding: 15px 24px;
  background: #28583e;
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #193d2a;
  transform: translateY(-2px);
}

@media (max-width: 550px) {
  .task-form {
    flex-direction: column;
  }
}
</style>