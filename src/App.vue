<script setup>
import { ref, computed } from 'vue'
import { categories, projects } from './data/projects.js'
import FilterBar from './components/FilterBar.vue'
import ProjectCard from './components/ProjectCard.vue'
import ProfileSection from './components/ProfileSection.vue'

const activeCategory = ref('all')

const visibleProjects = computed(() =>
  activeCategory.value === 'all'
    ? projects
    : projects.filter((p) => p.category === activeCategory.value),
)
</script>

<template>
  <div class="page">
    <header>
      <h1>林俊孝 — 軟體工程師作品集</h1>
      <p class="subtitle">
        6 年前端與系統維運實務（財經資訊 / 數位醫療）・自學 C# 與 Unity・SDD 規格驅動開發
      </p>
      <p class="github">
        <a href="https://github.com/psplover16" target="_blank" rel="noopener">GitHub：psplover16</a>
      </p>
    </header>

    <main>
      <FilterBar
        :categories="categories"
        :active="activeCategory"
        @select="activeCategory = $event"
      />
      <section class="grid" aria-label="作品列表">
        <ProjectCard v-for="p in visibleProjects" :key="p.id" :project="p" />
      </section>

      <ProfileSection />
    </main>

    <footer>
      <p>本站以 Vue 3 + JavaScript 開發，採 SDD 規格驅動流程（規格見 repo spec/SPEC.md）。</p>
    </footer>
  </div>
</template>

<style scoped>
.page {
  max-width: 1080px;
  margin: 0 auto;
  padding: 40px 20px 32px;
}
header h1 {
  margin: 0 0 8px;
  font-size: clamp(1.6rem, 4vw, 2.3rem);
}
.subtitle {
  margin: 0;
  color: var(--muted);
  line-height: 1.6;
}
.github {
  margin: 8px 0 0;
}
.github a {
  color: var(--accent);
  text-decoration: none;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 18px;
}
@media (max-width: 480px) {
  .grid {
    grid-template-columns: 1fr;
  }
  .page {
    padding: 28px 16px 24px;
  }
}
footer {
  margin-top: 48px;
  border-top: 1px solid var(--border);
  padding-top: 18px;
  color: var(--muted);
  font-size: 0.86rem;
}
</style>
