<script setup lang="ts">
import Book from '@/components/Book.vue'
</script>

<template>

  <section class="works-layout">
    <div class="book-offset">
      <Book />
    </div>
    <div class="flex flex-col gap-7">
    <div class="flex gap-6 pt-3 pb-3">
    <Button class="rounded-2xl bg-[#b9ebde] h-10 w-20 font-bold hover:bg-[#135f4b] hover:text-white">
      <RouterLink to="/works/design">Design</RouterLink>
    </Button>

    <Button class="rounded-2xl bg-[#b9ebde] h-10 w-20 font-bold hover:bg-[#135f4b] hover:text-white">
      <RouterLink to="/works/film">Film</RouterLink>
    </Button>

    <Button class="rounded-2xl bg-[#b9ebde] h-10 w-30 font-bold hover:bg-[#135f4b] hover:text-white">
      <RouterLink to="/works/illustrations">Illustrations</RouterLink>
    </Button>

    <Button class="rounded-2xl bg-[#b9ebde] h-10 w-30 font-bold hover:bg-[#135f4b] hover:text-white">
      <RouterLink to="/works/webtoon">Webtoon</RouterLink>
    </Button>

  </div>
    <h2 class="works-title">
    ¡Hojea mi sketchbook!
    </h2>
    </div>
  </section>
</template>

<style scoped>
.works-layout {
  min-height: calc(100vh - 4.5rem);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4rem;
  padding: 1.5rem 6rem 1.5rem 1rem;
  overflow: visible;
}

.book-offset {
  margin-left: 0;
  flex-shrink: 0;
}

.works-title {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
  font-size: clamp(1.75rem, 3.2vw, 3rem);
  font-weight: 700;
  color: #76131a;
}

@media (min-width: 901px) and (max-width: 1200px) {
  .works-layout {
    gap: 2rem;
    padding: 1.5rem 2rem 1.5rem 1rem;
  }

  .works-title {
    font-size: clamp(1.4rem, 2.4vw, 2.1rem);
  }
}

@media (max-width: 1350px) {
  .works-layout {
    flex-direction: column;
    justify-content: flex-start;
    padding: 2rem 1rem 1rem;
  }

  .book-offset {
    margin-left: 0;
  }

  .works-title {
    text-align: center;
  }
}
</style>
