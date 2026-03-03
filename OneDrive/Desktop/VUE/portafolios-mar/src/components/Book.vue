<template>
  <div class="book-container">
    <div class="book">

      <Page
        v-for="(page, index) in pages"
        :key="index"
        :flipped="index < currentPage"
        :zIndex="pages.length - index"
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
  { front: '/sketch1.jpg', back: '/sketch2.jpg' },
  { front: '/sketch3.jpg', back: '/sketch4.jpg' },
  { front: '/sketch5.jpg', back: '/sketch6.jpg' }
])

const currentPage = ref(0)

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
  display: flex;
  justify-content: center;
  align-items: center;
}

.book {
  position: relative;
  width: min(72vw, 400px);
  height: min(95vw, 550px);
  perspective: 2000px;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
