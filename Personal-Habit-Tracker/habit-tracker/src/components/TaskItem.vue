<script setup>
defineProps({
  task: Object
});

defineEmits(["toggle-task", "delete-task"]);
</script>

<template>
  <div class="task-item">
    <div class="task-info">
      <input
        type="checkbox"
        :checked="task.completed"
        @change="$emit('toggle-task', task.id)"
      />

      <span :class="{ completed: task.completed }">
        {{ task.title }}
      </span>
    </div>

    <button
      class="delete-btn"
      @click="$emit('delete-task', task.id)"
    >
      Delete
    </button>
  </div>
</template>

<style scoped>
.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: white;
  border: 1px solid #eeeee7;
  border-radius: 14px;
  margin-bottom: 12px;
  transition: 0.25s;
}

.task-item:hover {
  box-shadow: 0 6px 18px rgba(36, 75, 56, 0.06);
  transform: translateY(-2px);
}

.task-info {
  display: flex;
  align-items: center;
  gap: 14px;
}

.task-info input {
  width: 18px;
  height: 18px;
  accent-color: #397653;
  cursor: pointer;
}

.task-info span {
  font-size: 15px;
}

.completed {
  text-decoration: line-through;
  color: #a5aaa1;
}

.delete-btn {
  background: #fff1ed;
  color: #c16a54;
  border: none;
  padding: 9px 14px;
  border-radius: 8px;
  cursor: pointer;
}

.delete-btn:hover {
  background: #fce1da;
}
</style>