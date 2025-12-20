<template>
  <section class="projects">
    <h2 class="section-title">Projects</h2>

    <div class="project" v-for="app in applications" :key="app.title">
      <div class="image">
        <img :src="app.img" alt="Project image placeholder" />
      </div>

      <div class="info">
        <h3>{{ app.title }}</h3>
        <Marked :value="app.description" />
      </div>
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { AppState } from '../AppState.js'

export default {
  setup() {
    return {
      applications: computed(() => AppState.applications)
    }
  }
}
</script>

<style scoped>
.projects {
  background-color: #0b1020;
  padding: 5rem 2rem;
}

.section-title {
  color: #ffffff;
  font-size: 2.2rem;
  margin-bottom: 3rem;
  text-align: center;
}

.project {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 3rem;
  max-width: 1100px;
  margin: 0 auto 5rem auto;
}

.image img {
  width: 100%;
  border-radius: 8px;
  background: #11162d;
  border: 1px solid rgba(0, 234, 255, 0.25);
}

.info h3 {
  color: #00eaff;
  font-size: 1.6rem;
  margin-bottom: 1rem;
}

.info {
  color: #cfd6ff;
  line-height: 1.6;
}

@media (max-width: 900px) {
  .project {
    grid-template-columns: 1fr;
  }
}
</style>
