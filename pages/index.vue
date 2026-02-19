<script setup lang="ts">
const store = useNotesStore()
const router = useRouter()

useHead({ title: 'Мои заметки' })

const noteToDelete = ref<string | null>(null)
const showDeleteModal = ref(false)

function notesLabel(n: number): string {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 14) return `${n} заметок`
  if (mod10 === 1) return `${n} заметка`
  if (mod10 >= 2 && mod10 <= 4) return `${n} заметки`
  return `${n} заметок`
}

const askDelete = (id: string) => {
  noteToDelete.value = id
  showDeleteModal.value = true
}

const deleteNote = () => {
  if (noteToDelete.value) store.deleteNote(noteToDelete.value)
  noteToDelete.value = null
}
</script>

<template>
  <main class="page notes-page">
    <div class="container">
      <header class="notes-header">
        <div class="notes-header__text">
          <h1 class="notes-header__title">Мои заметки</h1>
          <p class="notes-header__count">{{ notesLabel(store.notes.length) }}</p>
        </div>
        <Button @click="router.push('/notes/new')">
          <IconPlus />
          Новая заметка
        </Button>
      </header>

      <Transition name="fade" mode="out-in">
        <div v-if="store.notes.length === 0" class="empty-state">
          <div class="empty-state__icon">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <h2 class="empty-state__title">Заметок пока нет</h2>
          <p class="empty-state__description">
            Создайте первую заметку и начните организовывать свои задачи.
          </p>
          <Button @click="router.push('/notes/new')">Создать заметку</Button>
        </div>

        <div v-else class="notes-grid">
          <TransitionGroup name="card" tag="div" class="notes-grid__inner">
            <NoteCard
              v-for="note in store.notes"
              :key="note.id"
              :note="note"
              @edit="(id) => router.push(`/notes/${id}`)"
              @delete="askDelete"
            />
          </TransitionGroup>
        </div>
      </Transition>
    </div>

    <ConfirmModal
      v-model="showDeleteModal"
      title="Удалить заметку"
      confirm-text="Удалить"
      cancel-text="Отменить"
      variant="danger"
      @confirm="deleteNote"
    >
      Вы уверены? Заметка и все её задачи будут удалены без возможности восстановления.
    </ConfirmModal>
  </main>
</template>

<style lang="scss" scoped>
.notes-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-4;
  margin-bottom: $spacing-8;

  @media (max-width: $bp-sm) {
    flex-direction: column;
    align-items: flex-start;
  }

  &__title {
    font-size: $font-size-3xl;
    font-weight: $font-weight-bold;
    color: $color-text;
    line-height: 1.2;

    @media (max-width: $bp-sm) {
      font-size: $font-size-2xl;
    }
  }

  &__count {
    font-size: $font-size-sm;
    color: $color-text-muted;
    margin-top: $spacing-1;
  }
}

.notes-grid__inner {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: $spacing-5;

  @media (max-width: $bp-sm) {
    grid-template-columns: 1fr;
  }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: $spacing-16 $spacing-4;
  gap: $spacing-4;

  &__icon {
    width: 96px;
    height: 96px;
    background-color: $color-primary-bg;
    border-radius: $radius-2xl;
    display: flex;
    align-items: center;
    justify-content: center;
    color: $color-primary;
    margin-bottom: $spacing-2;
  }

  &__title {
    font-size: $font-size-2xl;
    font-weight: $font-weight-semibold;
    color: $color-text;
  }

  &__description {
    font-size: $font-size-base;
    color: $color-text-muted;
    max-width: 360px;
    line-height: 1.6;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity $transition-base;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.card-enter-active {
  transition: opacity $transition-slow, transform $transition-spring;
}

.card-leave-active {
  transition: opacity $transition-base, transform $transition-base;
}

.card-enter-from {
  opacity: 0;
  transform: translateY(12px) scale(0.97);
}

.card-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

.card-move {
  transition: transform $transition-slow;
}
</style>
