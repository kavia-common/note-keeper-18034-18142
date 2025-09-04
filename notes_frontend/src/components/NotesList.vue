<script setup lang="ts">
import { computed } from 'vue'
import { useNotesStore } from '@/stores/notes'

const store = useNotesStore()

const items = computed(() => store.filteredNotes)
const selectedId = computed(() => store.selectedNoteId)

// PUBLIC_INTERFACE
function onSearch(input: string) {
  /** Update the notes search query. */
  store.setQuery(input)
}

// PUBLIC_INTERFACE
function newNote() {
  /** Create a new note and select it. */
  store.createNote({ title: 'Untitled', content: '' })
}

// PUBLIC_INTERFACE
function select(id: string) {
  /** Select a note by id. */
  store.selectNote(id)
}

// PUBLIC_INTERFACE
function remove(id: string) {
  /** Delete a note from sidebar action. */
  if (confirm('Delete this note? This cannot be undone.')) {
    store.deleteNote(id)
  }
}

</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <input
        class="search"
        type="text"
        placeholder="Search notes..."
        :value="store.query"
        @input="onSearch(($event.target as HTMLInputElement).value)"
        aria-label="Search notes"
      />
      <button class="btn primary" @click="newNote" aria-label="Create note">+ New</button>
    </div>

    <ul class="list" role="list">
      <li
        v-for="n in items"
        :key="n.id"
        class="row"
        :class="{ active: n.id === selectedId }"
        @click="select(n.id)"
      >
        <div class="meta">
          <div class="title" :title="n.title">{{ n.title || 'Untitled' }}</div>
          <div class="sub">{{ new Date(n.updatedAt).toLocaleString() }}</div>
        </div>
        <button
          class="icon-btn danger"
          title="Delete note"
          aria-label="Delete note"
          @click.stop="remove(n.id)"
        >
          ✕
        </button>
      </li>

      <li v-if="items.length === 0" class="empty">No notes found</li>
    </ul>
  </aside>
</template>

<style scoped>
:root {
  --primary: #1976d2;
  --accent: #82b1ff;
  --secondary: #424242;
}

.sidebar {
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--color-border);
  background: var(--color-background);
  min-height: 0; /* for flex children overflow */
}

.sidebar-header {
  display: flex;
  gap: 0.5rem;
  padding: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.search {
  flex: 1;
  padding: 0.5rem 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  outline: none;
  background: var(--color-background);
}

.search:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--primary) 20%, transparent);
}

.btn {
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-background);
  color: var(--primary);
  cursor: pointer;
}
.btn.primary {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}
.btn:hover {
  filter: brightness(0.98);
}

.list {
  list-style: none;
  margin: 0;
  padding: 0;
  overflow: auto;
  height: 100%;
}

.row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  cursor: pointer;
  border-bottom: 1px solid var(--color-border);
}
.row:hover {
  background: color-mix(in oklab, var(--accent) 20%, white);
}
.row.active {
  background: color-mix(in oklab, var(--primary) 14%, white);
}

.meta {
  flex: 1;
  min-width: 0;
}
.title {
  font-weight: 600;
  color: var(--secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sub {
  color: #777;
  font-size: 12px;
}

.icon-btn {
  background: transparent;
  border: none;
  color: #999;
  font-size: 14px;
  cursor: pointer;
  padding: 0.25rem 0.4rem;
  border-radius: 6px;
}
.icon-btn:hover {
  background: #f2f6ff;
  color: #d22c2c;
}
.icon-btn.danger:hover {
  background: #fdecec;
}
.empty {
  padding: 1rem;
  color: #777;
}
</style>
