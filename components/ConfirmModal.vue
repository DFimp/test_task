<script setup lang="ts">
interface Props {
  modelValue: boolean
  title: string
  confirmText?: string
  cancelText?: string
  variant?: 'primary' | 'danger'
}

const props = withDefaults(defineProps<Props>(), {
  confirmText: 'Подтвердить',
  cancelText: 'Отменить',
  variant: 'primary',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
}>()

const close = () => {
  emit('update:modelValue', false)
  emit('cancel')
}

const confirm = () => {
  emit('confirm')
  emit('update:modelValue', false)
}

const onEsc = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.modelValue) close()
}

onMounted(() => window.addEventListener('keydown', onEsc))
onUnmounted(() => window.removeEventListener('keydown', onEsc))

watch(
  () => props.modelValue,
  (open) => {
    if (process.client) document.body.style.overflow = open ? 'hidden' : ''
  },
)
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="modelValue"
        class="modal-overlay"
        role="dialog"
        aria-modal="true"
        @click.self="close"
      >
        <div class="modal">
          <div class="modal__header">
            <h3 class="modal__title">{{ title }}</h3>
            <button class="modal__close" aria-label="Закрыть" @click="close">
              <IconX />
            </button>
          </div>

          <div class="modal__body">
            <slot>Вы уверены, что хотите продолжить?</slot>
          </div>

          <div class="modal__footer">
            <Button variant="ghost" @click="close">{{ cancelText }}</Button>
            <Button :variant="variant === 'danger' ? 'danger' : 'primary'" @click="confirm">
              {{ confirmText }}
            </Button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-4;
  z-index: $z-modal;
}

.modal {
  background: $color-surface;
  border-radius: $radius-xl;
  box-shadow: $shadow-xl;
  width: 100%;
  max-width: 440px;
  overflow: hidden;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-5 $spacing-6;
    border-bottom: 1px solid $color-border;
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-semibold;
    color: $color-text;
  }

  &__close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: $radius-md;
    color: $color-text-muted;
    cursor: pointer;
    font-size: 20px;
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

  &__body {
    padding: $spacing-6;
    font-size: $font-size-base;
    color: $color-text-secondary;
    line-height: 1.6;
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: $spacing-3;
    padding: $spacing-4 $spacing-6;
    background-color: $color-surface-2;
    border-top: 1px solid $color-border;
  }
}

.modal-enter-active {
  transition: opacity $transition-slow;

  .modal {
    transition: transform $transition-spring, opacity $transition-slow;
  }
}

.modal-leave-active {
  transition: opacity $transition-base;
}

.modal-enter-from {
  opacity: 0;

  .modal {
    transform: scale(0.92) translateY(-8px);
    opacity: 0;
  }
}

.modal-leave-to {
  opacity: 0;

  .modal {
    transform: scale(0.95) translateY(4px);
    opacity: 0;
  }
}
</style>
