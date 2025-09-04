import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

export interface Note {
  id: string
  title: string
  content: string
  updatedAt: number
}

const STORAGE_KEY = 'nk.notes.v1'

function loadFromStorage(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Note[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveToStorage(notes: Note[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  } catch {
    // ignore storage errors
  }
}

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export const useNotesStore = defineStore('notes', () => {
  const notes = ref<Note[]>(loadFromStorage())
  const selectedNoteId = ref<string | null>(notes.value[0]?.id ?? null)
  const query = ref('')

  watch(
    notes,
    (n) => {
      saveToStorage(n)
    },
    { deep: true }
  )

  const sortedNotes = computed(() =>
    [...notes.value].sort((a, b) => b.updatedAt - a.updatedAt)
  )

  const filteredNotes = computed(() => {
    const q = query.value.trim().toLowerCase()
    if (!q) return sortedNotes.value
    return sortedNotes.value.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q)
    )
  })

  const selectedNote = computed(() =>
    notes.value.find((n) => n.id === selectedNoteId.value) ?? null
  )

  // PUBLIC_INTERFACE
  function createNote(initial?: Partial<Note>): Note {
    /** Create a new note and select it. */
    const now = Date.now()
    const note: Note = {
      id: generateId(),
      title: initial?.title?.trim() || 'Untitled',
      content: initial?.content ?? '',
      updatedAt: now,
    }
    notes.value.unshift(note)
    selectedNoteId.value = note.id
    return note
  }

  // PUBLIC_INTERFACE
  function selectNote(id: string | null) {
    /** Select a note by id (or null). */
    selectedNoteId.value = id
  }

  // PUBLIC_INTERFACE
  function updateNote(id: string, patch: Partial<Pick<Note, 'title' | 'content'>>) {
    /** Update note content/title and refresh updatedAt. */
    const idx = notes.value.findIndex((n) => n.id === id)
    if (idx === -1) return
    const updated: Note = {
      ...notes.value[idx],
      ...patch,
      updatedAt: Date.now(),
    }
    notes.value.splice(idx, 1, updated)
  }

  // PUBLIC_INTERFACE
  function deleteNote(id: string) {
    /** Delete a note by id and adjust selection if needed. */
    const idx = notes.value.findIndex((n) => n.id === id)
    if (idx === -1) return
    notes.value.splice(idx, 1)
    if (selectedNoteId.value === id) {
      selectedNoteId.value = notes.value[0]?.id ?? null
    }
  }

  // PUBLIC_INTERFACE
  function setQuery(q: string) {
    /** Set the search query used for filtering notes. */
    query.value = q
  }

  return {
    notes,
    query,
    selectedNoteId,
    selectedNote,
    filteredNotes,
    createNote,
    selectNote,
    updateNote,
    deleteNote,
    setQuery,
  }
})
