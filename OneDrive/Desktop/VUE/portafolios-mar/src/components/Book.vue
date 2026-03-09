<template>
  <div class="book-container">
    <div class="book">

      <Page
        v-for="(page, index) in pages"
        :key="index"
        :flipped="index < currentPage"
        :zIndex="getPageZIndex(index)"
        @click="handlePageClick"
      >
        <template #front>
          <img :src="page.front" />
        </template>

        <template #back>
          <img :src="page.back" />
        </template>
      </Page>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Page from './Pages.vue'

interface PageData {
  front: string
  back: string
}

const pages = ref<PageData[]>([
  { front: '/imagenes/sketchbookFront.png', back: '/imagenes/sketch1.png' },
  { front: '/imagenes/sketch2.png', back: '/imagenes/sketch7.png' },
  { front: '/imagenes/sketch4.png', back: '/imagenes/sketch3.png' },
  { front: '/imagenes/sketch6.png', back: '/imagenes/sketch5.png' },
  { front: '/imagenes/sketch8.png', back: '/imagenes/sketch9.png' },
  { front: '/imagenes/sketch10.png', back: '/imagenes/sketchbookBack.png' },
])

const currentPage = ref(0)

function getPageZIndex(index: number) {
  if (index < currentPage.value) {
    // La paginas en las que flipped =true se añaden a la izquierda, las más nuevas estan arriba en el eje z (profundidad).
    return pages.value.length + index
  }

  // Las paginas en las que flipped=false se quedan en la derecha, la siguiente se queda arriba en el eje z
  return pages.value.length - index
}

function handlePageClick(event: MouseEvent) {
  const pageElement = event.currentTarget as HTMLElement | null
  if (!pageElement) return

  const rect = pageElement.getBoundingClientRect()
  const clickIsOnLeftSide = event.clientX < rect.left + rect.width / 2

  if (clickIsOnLeftSide) {
    if (currentPage.value > 0) {
      currentPage.value--
    }
    return
  }

  if (currentPage.value < pages.value.length) {
    currentPage.value++
  }
}
</script>

<style scoped>
.book-container {
  --book-width: clamp(185px, 45vw, 350px);
  --book-height: clamp(290px, 72vw, 550px);
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: calc(var(--book-width) * 1.9);
  height: var(--book-height);
  overflow: visible;
}

.book {
  position: relative;
  width: var(--book-width);
  height: var(--book-height);
  perspective: 2000px;
  overflow: visible;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (min-width: 641px) and (max-width: 1100px) {
  .book-container {
    --book-width: clamp(172px, 30.5vw, 274px);
    --book-height: clamp(270px, 48vw, 430px);
    width: calc(var(--book-width) * 1.75);
  }
}

@media (max-width: 640px) {
  .book-container {
    --book-width: clamp(140px, 40.7vw, 216px);
    --book-height: clamp(220px, 64vw, 340px);
    width: calc(var(--book-width) * 1.9);
  }
}
</style>
