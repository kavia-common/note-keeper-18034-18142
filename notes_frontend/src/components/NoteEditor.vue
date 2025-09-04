<script setup lang="ts">
import { computed } from 'vue'
import { useNotesStore } from '@/stores/notes'

const store = useNotesStore()
const note = computed(() => store.selectedNote)

// PUBLIC_INTERFACE
function updateTitle(e: Event) {
  /** Update the title of the selected note. */
  const value = (e.target as HTMLInputElement).value
  if (!note.value) return
  store.updateNote(note.value.id, { title: value })
}

// PUBLIC_INTERFACE
function updateContent(e: Event) {
  /** Update the content of the selected note. */
  const value = (e.target as HTMLTextAreaElement).value
  if (!note.value) return
  store.updateNote(note.value.id, { content: value })
}

// PUBLIC_INTERFACE
function removeNote() {
  /** Delete the selected note from the editor. */
  if (note.value && confirm('Delete this note?')) {
    store.deleteNote(note.value.id)
  }
}

// PUBLIC_INTERFACE
function createNote() {
  /** Create a new note from the editor when none is selected. */
  store.createNote()
}
</script>

<template>
  <section class="editor">
    <template v-if="note">
      <div class="toolbar">
        <div class="info">
          <span class="badge">Last edited</span>
          <span class="time">{{ new Date(note.updatedAt).toLocaleString() }}</span>
        </div>
        <button class="danger" @click="removeNote" aria-label="Delete note">Delete</button>
      </div>

      <input
        class="title"
        :value="note.title"
        @input="updateTitle"
        placeholder="Title"
        aria-label="Note title"
      />

      <textarea
        class="content"
        :value="note.content"
        @input="updateContent"
        placeholder="Write your note here..."
        aria-label="Note content"
      />
    </template>

    <template v-else>
      <div class="empty-state">
        <h2>No note selected</h2>
        <p>Create a new note to get started.</p>
        <button class="primary" @click="createNote">Create note</button>
      </div>
    </template>
  </section>
</template>

<style scoped>
:root {
  --primary: #1976d2;
  --accent: #82b1ff;
  --secondary: #424242;
}

.editor {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--color-background);
}

.toolbar {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  align-items: center;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--color-border);
  background: #f9fbff;
}

.info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #666;
  font-size: 12px;
}
.badge {
  background: color-mix(in oklab, var(--accent) 35%, white);
  color: #0f3a66;
  padding: 0.15rem 0.45rem;
  border-radius: 999px;
  font-weight: 600;
}
.time {
  color: #6b7280;
}

button.primary,
button.danger {
  border: 1px solid var(--color-border);
  background: var(--primary);
  color: #fff;
  padding: 0.45rem 0.8rem;
  border-radius: 8px;
  cursor: pointer;
}
button.danger {
  background: #ef4444;
  border-color: #ef4444;
}
button.primary:hover,
button.danger:hover {
  filter: brightness(0.96);
}

.title {
  margin: 1rem 1rem 0.5rem 1rem;
  font-size: 1.4rem;
  font-weight: 700;
  padding: 0.5rem 0.75rem;
  border: 1px solid transparent;
  border-radius: 8px;
  color: var(--secondary);
  background: transparent;
  outline: none;
}
.title:focus {
  border-color: var(--primary);
  background: #fff;
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--primary) 20%, transparent);
}

.content {
  margin: 0 1rem 1rem 1rem;
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  min-height: 50vh;
  flex: 1;
  resize: vertical;
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell,
    Noto Sans, sans-serif;
  line-height: 1.5;
}
.content:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--primary) 20%, transparent);
}

.empty-state {
  margin: auto;
  text-align: center;
}
.empty-state h2 {
  color: var(--secondary);
  margin-bottom: 0.25rem;
}
.empty-state p {
  color: #6b7280;
  margin-bottom: 0.75rem;
}
</style>
