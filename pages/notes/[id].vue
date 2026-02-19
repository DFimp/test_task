<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const notes = useNotesStore()
const editor = useEditorStore()

const noteId = computed(() => route.params.id as string)

const showCancelModal = ref(false)
const showDeleteModal = ref(false)

const localTitle = ref('')
const titleEditing = ref(false)

watch(
  () => editor.note?.title,
  (val) => { if (!titleEditing.value && val !== undefined) localTitle.value = val },
  { immediate: true },
)

const shortcuts = (e: KeyboardEvent) => {
  if (!e.ctrlKey) return
  if (e.shiftKey && e.key.toLowerCase() === 'z') {
    e.preventDefault()
    editor.redo()
  } else if (!e.shiftKey && e.key.toLowerCase() === 'z') {
    e.preventDefault()
    editor.undo()
  }
}

onMounted(() => {
  if (noteId.value === 'new') {
    editor.create()
    localTitle.value = ''
    window.addEventListener('keydown', shortcuts)
    return
  }

  const note = notes.getNoteById(noteId.value)
  if (!note) {
    router.replace('/')
    return
  }
  editor.start(noteId.value)
  localTitle.value = note.title

  window.addEventListener('keydown', shortcuts)
})

onUnmounted(() => {
  editor.end()
  window.removeEventListener('keydown', shortcuts)
})

const syncTitle = () => {
  titleEditing.value = false
  if (editor.note && localTitle.value !== editor.note.title) {
    editor.setTitle(localTitle.value)
  }
}

const save = () => {
  if (editor.note && localTitle.value !== editor.note.title) {
    editor.setTitle(localTitle.value)
  }
  editor.save()
  router.push('/')
}

const isDirty = computed(() => {
  if (!editor.note) return false
  return localTitle.value !== editor.note.title || editor.canUndo
})

const discard = () => {
  if (isDirty.value) {
    showCancelModal.value = true
  } else {
    editor.end()
    router.push('/')
  }
}

const cancelEdit = () => {
  editor.end()
  router.push('/')
}

const deleteNote = () => {
  const wasNew = editor.isNew
  editor.end()
  if (!wasNew) notes.deleteNote(noteId.value)
  router.push('/')
}

useHead({
  title: computed(() => editor.note?.title || 'Редактирование'),
})
</script>

<template>
  <main class="page edit-page">
    <div class="container">
      <div class="edit-page__topbar">
        <button class="back-link" @click="discard">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Все заметки
        </button>

        <div class="undo-redo">
          <button
            class="undo-redo__btn"
            :disabled="!editor.canUndo"
            title="Отменить (Ctrl+Z)"
            aria-label="Отменить"
            @click="editor.undo()"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="9 14 4 9 9 4" />
              <path d="M20 20v-7a4 4 0 0 0-4-4H4" />
            </svg>
          </button>
          <button
            class="undo-redo__btn"
            :disabled="!editor.canRedo"
            title="Повторить (Ctrl+Shift+Z)"
            aria-label="Повторить"
            @click="editor.redo()"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="15 14 20 9 15 4" />
              <path d="M4 20v-7a4 4 0 0 1 4-4h12" />
            </svg>
          </button>
          <span class="undo-redo__hint">Ctrl+Z / Ctrl+Shift+Z</span>
        </div>
      </div>

      <div v-if="editor.note" class="edit-page__content">
        <div class="title-section">
          <input
            v-model="localTitle"
            class="title-input"
            type="text"
            placeholder="Название заметки..."
            maxlength="200"
            @focus="titleEditing = true"
            @blur="syncTitle"
          />
        </div>

        <TodoList
          :todos="editor.note.todos"
          @toggle="editor.toggleTodo"
          @text-change="editor.setTodoText"
          @delete="editor.removeTodo"
          @add="editor.addTodo()"
        />

        <div class="action-bar">
          <Button v-if="!editor.isNew" variant="danger" @click="showDeleteModal = true">
            <IconTrash />
            Удалить заметку
          </Button>

          <div class="action-bar__right">
            <Button variant="ghost" @click="discard">Отменить</Button>
            <Button variant="primary" @click="save">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              Сохранить
            </Button>
          </div>
        </div>
      </div>

      <div v-else class="edit-page__loading">
        <p>Загрузка...</p>
      </div>
    </div>

    <ConfirmModal
      v-model="showCancelModal"
      title="Отменить редактирование?"
      confirm-text="Отменить изменения"
      cancel-text="Продолжить"
      variant="danger"
      @confirm="cancelEdit"
    >
      Все несохранённые изменения будут потеряны.
    </ConfirmModal>

    <ConfirmModal
      v-model="showDeleteModal"
      title="Удалить заметку?"
      confirm-text="Удалить"
      cancel-text="Отменить"
      variant="danger"
      @confirm="deleteNote"
    >
      Заметка и все её задачи будут удалены без возможности восстановления.
    </ConfirmModal>
  </main>
</template>

<style lang="scss" scoped>
.edit-page__topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-4;
  margin-bottom: $spacing-8;
  flex-wrap: wrap;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: $spacing-1;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  color: $color-text-secondary;
  padding: $spacing-2 $spacing-3;
  border-radius: $radius-md;
  border: none;
  background: transparent;
  font-family: inherit;
  cursor: pointer;
  transition: background-color $transition-fast, color $transition-fast;

  &:hover {
    background-color: $color-surface-2;
    color: $color-text;
  }

  &:focus-visible {
    outline: 2px solid $color-primary;
    outline-offset: 2px;
  }
}

.undo-redo {
  display: flex;
  align-items: center;
  gap: $spacing-1;

  &__btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: $radius-md;
    color: $color-text-secondary;
    cursor: pointer;
    transition: background-color $transition-fast, color $transition-fast;

    &:hover:not(:disabled) {
      background-color: $color-surface-2;
      color: $color-text;
    }

    &:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 2px;
    }
  }

  &__hint {
    font-size: $font-size-xs;
    color: $color-text-muted;
    margin-left: $spacing-2;

    @media (max-width: $bp-sm) {
      display: none;
    }
  }
}

.edit-page__content {
  display: flex;
  flex-direction: column;
  gap: $spacing-6;
}

.title-section {
  border-bottom: 2px solid $color-border;
  padding-bottom: $spacing-4;
  transition: border-color $transition-fast;

  &:focus-within {
    border-color: $color-primary;
  }
}

.title-input {
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  font-size: $font-size-3xl;
  font-weight: $font-weight-bold;
  color: $color-text;
  line-height: 1.2;

  @media (max-width: $bp-sm) {
    font-size: $font-size-2xl;
  }

  &::placeholder {
    color: $color-text-muted;
    font-weight: $font-weight-normal;
  }
}

.action-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-4;
  padding: $spacing-5;
  background: $color-surface;
  border: 1.5px solid $color-border;
  border-radius: $radius-xl;

  @media (max-width: $bp-sm) {
    flex-direction: column;
    align-items: stretch;

    .action-bar__right {
      flex-direction: column;

      :deep(.btn) {
        width: 100%;
      }
    }
  }

  &__right {
    display: flex;
    align-items: center;
    gap: $spacing-3;
    flex-wrap: wrap;
  }
}

.edit-page__loading {
  text-align: center;
  padding: $spacing-16;
  color: $color-text-muted;
}
</style>
