<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  to?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
})
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`]"
  >
    <slot />
  </NuxtLink>
  <button
    v-else
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`]"
    :disabled="disabled"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<style lang="scss" scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-2;
  border: 1.5px solid transparent;
  border-radius: $radius-md;
  font-weight: $font-weight-medium;
  font-family: inherit;
  cursor: pointer;
  text-decoration: none;
  transition: all $transition-fast;
  white-space: nowrap;
  user-select: none;
  position: relative;

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    pointer-events: none;
  }

  &:focus-visible {
    outline: 2px solid $color-primary;
    outline-offset: 2px;
  }

  &--sm {
    padding: $spacing-1 $spacing-3;
    font-size: $font-size-sm;
    border-radius: $radius-sm;
    gap: $spacing-1;
  }

  &--md {
    padding: $spacing-2 $spacing-4;
    font-size: $font-size-sm;
  }

  &--primary {
    background-color: $color-primary;
    border-color: $color-primary;
    color: #fff;

    &:hover:not(:disabled) {
      background-color: $color-primary-dark;
      border-color: $color-primary-dark;
      box-shadow: 0 4px 12px rgba($color-primary, 0.35);
    }
  }

  &--secondary {
    background-color: $color-surface;
    border-color: $color-border;
    color: $color-text;

    &:hover:not(:disabled) {
      background-color: $color-surface-2;
      border-color: $color-border-strong;
    }
  }

  &--danger {
    background-color: $color-danger;
    border-color: $color-danger;
    color: #fff;

    &:hover:not(:disabled) {
      background-color: $color-danger-dark;
      border-color: $color-danger-dark;
      box-shadow: 0 4px 12px rgba($color-danger, 0.35);
    }

    &:focus-visible {
      outline-color: $color-danger;
    }
  }

  &--ghost {
    background-color: transparent;
    border-color: transparent;
    color: $color-text-secondary;

    &:hover:not(:disabled) {
      background-color: $color-surface-2;
      color: $color-text;
    }
  }
}
</style>
