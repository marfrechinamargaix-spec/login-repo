<script setup lang="ts">
import { RouterView } from 'vue-router';
import NavigatorGen from './components/ui/NavigatorGen.vue';

</script>

<template>
  <main>   
    <NavigatorGen home-route="/" />
    <RouterView />
  </main>
</template>

<style scoped>
main {
  padding-top: 4.5rem;
}
</style>
