<script setup lang="ts">
import type { Note } from '~/stores/notes'

interface Props {
  note: Note
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'edit', id: string): void
  (e: 'delete', id: string): void
}>()

const preview = computed(() => props.note.todos.slice(0, 3))
const done = computed(() => props.note.todos.filter((t) => t.completed).length)
const dateStr = computed(() =>
  new Date(props.note.updatedAt).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }),
)
</script>

<template>
  <article class="note-card">
    <div class="note-card__body">
      <header class="note-card__header">
        <h3 class="note-card__title">{{ note.title || 'Без названия' }}</h3>
        <time class="note-card__date" :datetime="note.updatedAt">
          {{ dateStr }}
        </time>
      </header>

      <ul v-if="preview.length" class="note-card__todos">
        <li
          v-for="todo in preview"
          :key="todo.id"
          class="note-card__todo-item"
          :class="{ 'note-card__todo-item--completed': todo.completed }"
        >
          <span class="note-card__todo-dot" />
          <span class="note-card__todo-text">
            {{ todo.text || 'Пустая задача' }}
          </span>
        </li>
      </ul>

      <p v-else class="note-card__empty">Задач пока нет</p>

      <div v-if="note.todos.length" class="note-card__progress">
        <div class="note-card__bar">
          <div
            class="note-card__fill"
            :style="{ width: `${(done / note.todos.length) * 100}%` }"
          />
        </div>
        <span class="note-card__ratio">
          {{ done }}/{{ note.todos.length }}
        </span>
      </div>
    </div>

    <footer class="note-card__footer">
      <Button variant="secondary" size="sm" @click="emit('edit', note.id)">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
        Редактировать
      </Button>

      <Button variant="ghost" size="sm" @click="emit('delete', note.id)">
        <IconTrash />
        Удалить
      </Button>
    </footer>
  </article>
</template>

<style lang="scss" scoped>
.note-card {
  background: $color-surface;
  border: 1.5px solid $color-border;
  border-radius: $radius-xl;
  display: flex;
  flex-direction: column;
  transition: border-color $transition-base,
              box-shadow $transition-base,
              transform $transition-base;
  overflow: hidden;

  &:hover {
    border-color: $color-primary-light;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }

  &__body {
    padding: $spacing-5;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: $spacing-3;
  }

  &__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: $spacing-3;
  }

  &__title {
    font-size: $font-size-base;
    font-weight: $font-weight-semibold;
    color: $color-text;
    line-height: 1.4;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  &__date {
    font-size: $font-size-xs;
    color: $color-text-muted;
    white-space: nowrap;
    flex-shrink: 0;
    margin-top: 2px;
  }

  &__todos {
    display: flex;
    flex-direction: column;
    gap: $spacing-1;
    flex: 1;
  }

  &__todo-item {
    display: flex;
    align-items: center;
    gap: $spacing-2;
    font-size: $font-size-sm;
    color: $color-text-secondary;

    &--completed {
      .note-card__todo-text {
        color: $color-text-muted;
        background: linear-gradient(currentColor, currentColor) 0 calc(50% + 1px) / 100% 1.5px no-repeat;
      }

      .note-card__todo-dot {
        background-color: $color-success;
      }
    }
  }

  &__todo-dot {
    width: 6px;
    height: 6px;
    border-radius: $radius-full;
    background-color: $color-primary-light;
    flex-shrink: 0;
  }

  &__todo-text {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__empty {
    font-size: $font-size-sm;
    color: $color-text-muted;
    font-style: italic;
  }

  &__progress {
    display: flex;
    align-items: center;
    gap: $spacing-2;
    margin-top: auto;
  }

  &__bar {
    flex: 1;
    height: 4px;
    background-color: $color-border;
    border-radius: $radius-full;
    overflow: hidden;
  }

  &__fill {
    height: 100%;
    background-color: $color-success;
    border-radius: $radius-full;
    transition: width $transition-slow;
  }

  &__ratio {
    font-size: $font-size-xs;
    color: $color-text-muted;
    font-weight: $font-weight-medium;
    white-space: nowrap;
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: $spacing-2;
    padding: $spacing-3 $spacing-5;
    border-top: 1px solid $color-border;
    background-color: $color-surface-2;
  }
}
</style>
