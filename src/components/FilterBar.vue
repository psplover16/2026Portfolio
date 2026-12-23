<script setup>
defineProps({
  categories: { type: Array, required: true },
  active: { type: String, required: true },
})
defineEmits(['select'])
</script>

<template>
  <nav class="filter-bar" aria-label="作品分類">
    <button
      v-for="c in categories"
      :key="c.id"
      type="button"
      :class="{ active: c.id === active }"
      @click="$emit('select', c.id)"
    >
      {{ c.label }}
    </button>
  </nav>
</template>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 18px 0 22px;
}
button {
  font: inherit;
  font-size: 0.92rem;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--muted);
  cursor: pointer;
}
button:hover {
  color: var(--text);
  border-color: var(--accent);
}
button.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #0b1220;
  font-weight: 700;
}
</style>
