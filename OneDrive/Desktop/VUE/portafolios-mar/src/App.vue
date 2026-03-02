<script setup lang="ts">
import { computed } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import NavigatorGen from './components/ui/NavigatorGen.vue';
import Footer from './components/Footer.vue';

const route = useRoute()
const showFooter = computed(() => route.path !== '/')

</script>

<template>
  <div class="min-h-screen flex flex-col">
    <NavigatorGen home-route="/" />
    <main class="flex-1">
      <RouterView />
    </main>
    <Footer v-if="showFooter" />
  </div>
</template>

<style scoped>
main {
  padding-top: 4.5rem;
}
</style>
