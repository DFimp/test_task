<script setup lang="ts">
import type { TodoItem } from '~/stores/notes'

interface Props {
  todo: TodoItem
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'toggle', id: string): void
  (e: 'textChange', id: string, text: string): void
  (e: 'delete', id: string): void
}>()

const localText = ref(props.todo.text)
const editing = ref(false)
const inputRef = ref<HTMLInputElement | null>(null)

watch(
  () => props.todo.text,
  (val) => { if (!editing.value) localText.value = val },
)

const blur = () => {
  editing.value = false
  if (localText.value !== props.todo.text) {
    emit('textChange', props.todo.id, localText.value)
  }
}
</script>

<template>
  <div class="todo-item" :class="{ 'todo-item--completed': todo.completed }">
    <button
      class="todo-item__check"
      :class="{ 'todo-item__check--on': todo.completed }"
      :aria-label="todo.completed ? 'Снять отметку' : 'Отметить выполненным'"
      @click="emit('toggle', todo.id)"
    >
      <Transition name="check">
        <svg
          v-if="todo.completed"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="2 6 5 9 10 3" />
        </svg>
      </Transition>
    </button>

    <input
      ref="inputRef"
      v-model="localText"
      class="todo-item__input"
      type="text"
      placeholder="Название задачи..."
      @focus="editing = true"
      @blur="blur"
      @keydown.enter="inputRef?.blur()"
    />

    <button
      class="todo-item__delete"
      aria-label="Удалить задачу"
      @click="emit('delete', todo.id)"
    >
      <IconX />
    </button>
  </div>
</template>

<style lang="scss" scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: $spacing-3;
  padding: $spacing-2 $spacing-3;
  border-radius: $radius-md;
  transition: background-color $transition-fast;

  &:hover {
    background-color: $color-surface-2;

    .todo-item__delete {
      opacity: 1;
    }
  }

  &--completed {
    .todo-item__input {
      field-sizing: content;
      width: auto;
      color: $color-text-muted;
      background: linear-gradient(currentColor, currentColor) 0 calc(50% + 3px) / 100% 1.5px no-repeat;
    }
  }

  &__check {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    border: 2px solid $color-border-strong;
    border-radius: $radius-sm;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all $transition-fast;
    color: #fff;

    &:hover {
      border-color: $color-primary;
    }

    &--on {
      background-color: $color-primary;
      border-color: $color-primary;
    }

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 2px;
    }
  }

  &__input {
    flex: 1;
    min-width: 0;
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    font-size: $font-size-sm;
    color: $color-text;
    padding: $spacing-1 0;
    transition: color $transition-fast;

    &::placeholder {
      color: $color-text-muted;
    }
  }

  &__delete {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: $radius-sm;
    color: $color-text-muted;
    cursor: pointer;
    font-size: 16px;
    opacity: 0;
    transition: all $transition-fast;
    flex-shrink: 0;

    &:hover {
      background-color: $color-danger-bg;
      color: $color-danger;
    }

    &:focus-visible {
      opacity: 1;
      outline: 2px solid $color-danger;
      outline-offset: 2px;
    }
  }
}

.check-enter-active {
  transition: transform $transition-spring, opacity $transition-base;
}

.check-leave-active {
  transition: transform $transition-fast, opacity $transition-fast;
}

.check-enter-from,
.check-leave-to {
  transform: scale(0);
  opacity: 0;
}
</style>
