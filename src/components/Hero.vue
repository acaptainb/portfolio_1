<template>
  <section class="hero">
    <div class="content">
      <h1>{{ about.name }}</h1>
      <h2>{{ about.title }}</h2>
      <p>{{ about.summary }}</p>
    </div>
  </section>
</template>

<script>
import { AppState } from '../AppState.js'

export default {
  computed: {
    about() {
      return AppState.about
    }
  }
}
</script>

<style scoped>
.hero {
  min-height: 80vh;
  display: flex;
  align-items: center;
  background-color: #0b1020;
  padding: 4rem 2rem;
}

.content {
  max-width: 900px;
  margin: 0 auto;
}

h1 {
  font-size: 3.2rem;
  font-weight: 700;
  color: #ffffff;
}

h2 {
  font-size: 1.4rem;
  margin-top: 0.5rem;
  color: #00eaff;
  font-weight: 500;
}

p {
  margin-top: 1.5rem;
  font-size: 1.1rem;
  line-height: 1.7;
  color: #cfd6ff;
  max-width: 700px;
}
</style>
