<template>
  <div
    class="page"
    :class="{ flipped }"
    :style="{ zIndex }"
    @click="handleClick"
  >
    <div class="page-front">
      <slot name="front" />
    </div>

    <div class="page-back">
      <slot name="back" />
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  flipped: boolean
  zIndex: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

function handleClick(event: MouseEvent) {
  emit('click', event)
}
</script>

<style scoped>
.page {
  position: absolute;
  width: 100%;
  height: 100%;
  transform-origin: left center;
  transform-style: preserve-3d;
  transition: transform 0.8s cubic-bezier(.65,.05,.36,1);
  cursor: pointer;
}

.page.flipped {
  transform: rotateY(-180deg);
}

.page-front,
.page-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  background: #fdfaf5;
  border: 1px solid rgba(0,0,0,0.08);
  border-radius: 0 10px 10px 0;
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(0,0,0,0.12);
  display: flex;
  align-items: center;
  justify-content: center;
}

.page-back {
  transform: rotateY(180deg);
}

.page.flipped .page-front,
.page.flipped .page-back {
  border-radius: 10px 0 0 10px;
}
</style>
