<script lang="ts" setup>
</script>

<template>
  <section class="home-stage">
    <div class="intro">
      <h1 class="title">
        Hola, soy <br />
        <span class="title-accent">Mar Frechina Margaix</span>
      </h1>
      <p class="subtitle">
        Hago ilustracion secuencial, pintura digital, correccion de color audiovisual y diseno.
      </p>
    </div>
  </section>
</template>

<style scoped>
.home-stage {
  min-height: calc(100vh - 4.5rem);
  background: linear-gradient(120deg, #4e0718 0%, #6b0f24 45%, #8c1935 100%);
  color: #fff;
  display: flex;
  align-items: center;
}

.intro {
  padding: clamp(1.25rem, 3.5vw, 3rem);
  max-width: 46rem;
}

.title {
  font-size: clamp(2rem, 5.5vw, 5rem);
  font-weight: 700;
  line-height: 0.95;
}

.title-accent {
  font-style: italic;
}

.subtitle {
  margin-top: 1rem;
  max-width: 34ch;
  opacity: 0.9;
}
</style>
