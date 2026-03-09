<script lang="ts" setup>
</script>

<template>
  <section class="home-stage">
      <h1 class="title">
        Hola, soy <br />
        <span class="title-accent">Mar Frechina Margaix</span>
      </h1>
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

.title {
  font-size: clamp(2rem, 5.5vw, 5rem);
  font-weight: 700;
  line-height: 0.95;
}

.title-accent {
  font-style: italic;
}

</style>
