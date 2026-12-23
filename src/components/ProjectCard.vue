<script setup>
defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <article class="card" :class="{ featured: project.featured }">
    <div class="title-row">
      <h3>{{ project.title }}</h3>
      <span v-if="project.pwa" class="pwa-badge" title="Progressive Web App：可安裝至主畫面、離線可用">PWA</span>
    </div>
    <p class="tagline">{{ project.tagline }}</p>
    <p class="desc">{{ project.description }}</p>
    <ul class="tags">
      <li v-for="t in project.tech" :key="t">{{ t }}</li>
    </ul>
    <div class="links">
      <a v-if="project.demo" class="btn primary" :href="project.demo" target="_blank" rel="noopener">
        開啟 Demo
      </a>
      <a class="btn" :href="project.source" target="_blank" rel="noopener">原始碼</a>
      <a
        v-if="project.extraSource"
        class="btn"
        :href="project.extraSource.url"
        target="_blank"
        rel="noopener"
      >
        {{ project.extraSource.label }}
      </a>
    </div>
    <p v-if="project.demoNote" class="note">{{ project.demoNote }}</p>
  </article>
</template>

<style scoped>
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.card.featured {
  border-color: var(--accent-dim);
}
h3 {
  margin: 0;
  font-size: 1.15rem;
}
.title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.pwa-badge {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--accent);
  color: #0b1220;
}
.tagline {
  margin: 0;
  color: var(--accent);
  font-weight: 600;
  font-size: 0.92rem;
}
.desc {
  margin: 0;
  color: var(--muted);
  line-height: 1.65;
  font-size: 0.94rem;
  flex: 1;
}
.tags {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 4px 0;
  padding: 0;
}
.tags li {
  font-size: 0.78rem;
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--chip);
  color: var(--muted);
}
.links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
}
.btn {
  text-decoration: none;
  font-size: 0.88rem;
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid var(--border);
  color: var(--text);
}
.btn:hover {
  border-color: var(--accent);
}
.btn.primary {
  background: var(--accent);
  border-color: var(--accent);
  color: #0b1220;
  font-weight: 700;
}
.note {
  margin: 0;
  font-size: 0.8rem;
  color: var(--muted);
}
</style>
