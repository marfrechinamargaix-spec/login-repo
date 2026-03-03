<script setup lang="ts">
import Book from '@/components/Book.vue'
</script>

<template>
  <div class="flex place-content-center gap-6 pt-3 pb-3">
    <Button class="rounded-2xl bg-[#b9ebde] h-10 w-20 font-bold hover:bg-[#135f4b] hover:text-white">
      <RouterLink to="/works/design">Design</RouterLink>
    </Button>

    <Button class="rounded-2xl bg-[#b9ebde] h-10 w-20 font-bold hover:bg-[#135f4b] hover:text-white">
      <RouterLink to="/works/film">Film</RouterLink>
    </Button>

    <Button class="rounded-2xl bg-[#b9ebde] h-10 w-30 font-bold hover:bg-[#135f4b] hover:text-white">
      <RouterLink to="/works/illustrations">Illustrations</RouterLink>
    </Button>

  </div>
  <section class="works-layout">
    <div class="book-offset hidden lg:block">
      <Book />
    </div>

    <h2 class="works-title">
      <span>Flip through</span>
      <span class="italic">my sketchbook!</span>
    </h2>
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

@media (max-width: 900px) {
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
