<script setup lang="ts">
import NotesList from '@/components/NotesList.vue'
import NoteEditor from '@/components/NoteEditor.vue'
</script>

<template>
  <div class="app-root">
    <header class="app-header">
      <div class="brand">
        <div class="logo" aria-hidden="true">📝</div>
        <h1 class="title">Note Keeper</h1>
      </div>
      <div class="spacer" />
      <a class="link" href="https://vuejs.org/" target="_blank" rel="noreferrer">Vue 3</a>
    </header>

    <div class="app-body">
      <NotesList />
      <NoteEditor />
    </div>
  </div>
</template>

<style scoped>
:root {
  --primary: #1976d2;
  --accent: #82b1ff;
  --secondary: #424242;
}

.app-root {
  min-height: 100vh;
  display: grid;
  grid-template-rows: auto 1fr;
  background: var(--color-background);
}

.app-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--color-border);
  background: linear-gradient(0deg, #ffffff, #f7fbff);
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.logo {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: var(--primary);
  color: white;
  font-size: 16px;
}
.title {
  font-size: 1.1rem;
  color: var(--secondary);
  font-weight: 800;
}

.spacer {
  flex: 1;
}

.link {
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
}

.app-body {
  display: grid;
  grid-template-columns: 280px 1fr;
  min-height: 0; /* enable children to size correctly */
}

@media (max-width: 860px) {
  .app-body {
    grid-template-columns: 1fr;
  }
}
</style>
