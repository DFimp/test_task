import { defineStore } from 'pinia'
import { uid, clone } from '~/utils'
import { useNotesStore, type Note } from '~/stores/notes'

export const useEditorStore = defineStore('editor', () => {
  const note = ref<Note | null>(null)
  const isNew = ref(false)

  const { canUndo, canRedo, push, undo: histUndo, redo: histRedo, reset, clear } = useHistory<Note>()

  function start(noteId: string) {
    const found = useNotesStore().getNoteById(noteId)
    if (!found) return
    note.value = clone(found)
    reset(found)
    isNew.value = false
  }

  function create() {
    const blank: Note = {
      id: uid(),
      title: '',
      todos: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    note.value = clone(blank)
    reset(blank)
    isNew.value = true
  }

  function end() {
    note.value = null
    clear()
    isNew.value = false
  }

  function save() {
    if (!note.value) return
    if (isNew.value) {
      useNotesStore().addNote(note.value)
    } else {
      useNotesStore().updateNote(note.value)
    }
    end()
  }

  function snap() {
    if (note.value) push(note.value)
  }

  function undo() {
    const state = histUndo()
    if (state !== null) note.value = state
  }

  function redo() {
    const state = histRedo()
    if (state !== null) note.value = state
  }

  function setTitle(title: string) {
    if (!note.value) return
    note.value = { ...note.value, title }
    snap()
  }

  function addTodo() {
    if (!note.value) return
    note.value = {
      ...note.value,
      todos: [...note.value.todos, { id: uid(), text: '', completed: false }],
    }
    snap()
  }

  function setTodoText(todoId: string, text: string) {
    if (!note.value) return
    note.value = {
      ...note.value,
      todos: note.value.todos.map((t) => (t.id === todoId ? { ...t, text } : t)),
    }
    snap()
  }

  function toggleTodo(todoId: string) {
    if (!note.value) return
    note.value = {
      ...note.value,
      todos: note.value.todos.map((t) =>
        t.id === todoId ? { ...t, completed: !t.completed } : t,
      ),
    }
    snap()
  }

  function removeTodo(todoId: string) {
    if (!note.value?.todos) return
    note.value = {
      ...note.value,
      todos: note.value.todos.filter((t) => t.id !== todoId),
    }
    snap()
  }

  return {
    note,
    isNew,
    canUndo,
    canRedo,
    start,
    create,
    end,
    save,
    undo,
    redo,
    setTitle,
    addTodo,
    setTodoText,
    toggleTodo,
    removeTodo,
  }
})
