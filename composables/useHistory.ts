import { clone } from '~/utils'

export function useHistory<T>() {
  const _stack = shallowRef<T[]>([])
  const _cursor = ref(-1)

  const canUndo = computed(() => _cursor.value > 0)
  const canRedo = computed(() => _cursor.value < _stack.value.length - 1)

  function push(snapshot: T) {
    const next = [..._stack.value.slice(0, _cursor.value + 1), clone(snapshot)]
    _stack.value = next
    _cursor.value = next.length - 1
  }

  function undo(): T | null {
    if (!canUndo.value) return null
    _cursor.value--
    return clone(_stack.value[_cursor.value])
  }

  function redo(): T | null {
    if (!canRedo.value) return null
    _cursor.value++
    return clone(_stack.value[_cursor.value])
  }

  function reset(initial: T) {
    _stack.value = [clone(initial)]
    _cursor.value = 0
  }

  function clear() {
    _stack.value = []
    _cursor.value = -1
  }

  return { canUndo, canRedo, push, undo, redo, reset, clear }
}
