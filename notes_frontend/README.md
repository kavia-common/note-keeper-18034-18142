# Note Keeper (Vue 3 + Vite)

Minimalistic, light-themed notes app with create, edit, delete, list, and search. Notes are stored locally in the browser (localStorage) for now.

Features:
- Create, view, edit, and delete notes
- Search by title or content
- Responsive layout: header, sidebar list, main editor
- Light theme with palette:
  - Primary: #1976d2
  - Accent:  #82b1ff
  - Secondary: #424242

Getting started:
- Install: npm install
- Dev: npm run dev
- Build: npm run build
- Preview: npm run preview

Project structure highlights:
- src/stores/notes.ts: Pinia store with localStorage persistence
- src/views/NotesView.vue: Main app layout
- src/components/NotesList.vue: Sidebar with search and list
- src/components/NoteEditor.vue: Editor for the selected note

Notes data:
- Persisted to localStorage under key `nk.notes.v1`
- Future integration can swap the store's persistence layer with API calls.
