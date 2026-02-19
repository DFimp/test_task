<script setup lang="ts">
import type { TodoItem } from '~/stores/notes'

interface Props {
  todos: TodoItem[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'toggle', id: string): void
  (e: 'textChange', id: string, text: string): void
  (e: 'delete', id: string): void
  (e: 'add'): void
}>()

const done = computed(() => props.todos.filter((t) => t.completed).length)
</script>

<template>
  <section class="todos-section">
    <div class="todos-section__header">
      <h2 class="todos-section__title">Задачи</h2>
      <span class="todos-section__count">
        {{ done }} / {{ todos.length }} выполнено
      </span>
    </div>

    <TransitionGroup name="todo" tag="ul" class="todos-list">
      <li v-for="todo in todos" :key="todo.id">
        <TodoItem
          :todo="todo"
          @toggle="(id) => emit('toggle', id)"
          @text-change="(id, text) => emit('textChange', id, text)"
          @delete="(id) => emit('delete', id)"
        />
      </li>
    </TransitionGroup>

    <button class="add-todo-btn" @click="emit('add')">
      <IconPlus />
      Добавить задачу
    </button>
  </section>
</template>

<style lang="scss" scoped>
.todos-section {
  background: $color-surface;
  border: 1.5px solid $color-border;
  border-radius: $radius-xl;
  overflow: hidden;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-4 $spacing-5;
    border-bottom: 1px solid $color-border;
  }

  &__title {
    font-size: $font-size-base;
    font-weight: $font-weight-semibold;
    color: $color-text;
  }

  &__count {
    font-size: $font-size-sm;
    color: $color-text-muted;
  }
}

.todos-list {
  padding: $spacing-2;
  min-height: 56px;
  display: flex;
  flex-direction: column;
  gap: $spacing-1;
}

.add-todo-btn {
  display: flex;
  align-items: center;
  gap: $spacing-2;
  width: 100%;
  padding: $spacing-3 $spacing-5;
  font-size: $font-size-sm;
  color: $color-text-muted;
  cursor: pointer;
  transition: background-color $transition-fast, color $transition-fast;
  border-top: 1px solid $color-border;

  &:hover {
    background-color: $color-primary-bg;
    color: $color-primary;
  }

  &:focus-visible {
    outline: 2px solid $color-primary;
    outline-offset: -2px;
  }
}

.todo-enter-active {
  transition: opacity $transition-base, transform $transition-spring;
}

.todo-leave-active {
  transition: opacity $transition-fast, transform $transition-fast;
  position: absolute;
  width: 100%;
}

.todo-enter-from {
  opacity: 0;
  transform: translateX(-10px);
}

.todo-leave-to {
  opacity: 0;
  transform: translateX(10px);
}

.todo-move {
  transition: transform $transition-base;
}
</style>
