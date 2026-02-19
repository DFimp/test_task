import { defineStore } from 'pinia'
import { uid, clone } from '~/utils'

export interface TodoItem {
  id: string
  text: string
  completed: boolean
}

export interface Note {
  id: string
  title: string
  todos: TodoItem[]
  createdAt: string
  updatedAt: string
}

export const useNotesStore = defineStore('notes', {
  state: () => ({
    notes: [] as Note[],
  }),

  persist: true,

  getters: {
    getNoteById: (state) => (id: string) => state.notes.find((n) => n.id === id),
  },

  actions: {
    createNote() {
      const note: Note = {
        id: uid(),
        title: 'Новая заметка',
        todos: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      this.notes.unshift(note)
      return note
    },

    updateNote(note: Note) {
      const i = this.notes.findIndex((n) => n.id === note.id)
      if (i !== -1) {
        this.notes[i] = { ...clone(note), updatedAt: new Date().toISOString() }
      }
    },

    addNote(note: Note) {
      this.notes.unshift({ ...clone(note), updatedAt: new Date().toISOString() })
    },

    deleteNote(id: string) {
      this.notes = this.notes.filter((n) => n.id !== id)
    },
  },
})
