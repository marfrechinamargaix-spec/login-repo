<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface WorkCard {
  id: number
  src: string
  alt: string
  x: number
  y: number
  z: number
  ratio: number
}

const cards = ref<WorkCard[]>([
  { id: 1, src: '/imagenes/ilustración/ilustracion1.jpg', alt: 'Illustration 1', x: 52, y: 18, z: 2, ratio: 7 / 11 },
  { id: 2, src: '/imagenes/ilustración/ilustracion2.jpg', alt: 'Illustration 2', x: 70, y: 28, z: 3, ratio: 7 / 11 },
  { id: 3, src: '/imagenes/ilustración/ilustracion3.jpg', alt: 'Illustration 3', x: 58, y: 50, z: 4, ratio: 7 / 11 },
  { id: 4, src: '/imagenes/ilustración/ilustracion4.jpg', alt: 'Illustration 4', x: 76, y: 58, z: 5, ratio: 7 / 11 },
])

const boardRef = ref<HTMLElement | null>(null)
const expandedImage = ref<WorkCard | null>(null)
let maxZ = 10

const dragState = ref<{
  id: number
  startX: number
  startY: number
  startCardX: number
  startCardY: number
  halfWidthPercent: number
  halfHeightPercent: number
  moved: boolean
} | null>(null)

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function onPointerDown(card: WorkCard, event: PointerEvent) {
  const board = boardRef.value
  if (!board) return
  const cardElement = event.currentTarget as HTMLElement | null
  if (!cardElement) return

  const boardRect = board.getBoundingClientRect()
  const halfWidthPercent = (cardElement.offsetWidth / boardRect.width) * 50
  const halfHeightPercent = (cardElement.offsetHeight / boardRect.height) * 50

  maxZ += 1
  card.z = maxZ

  dragState.value = {
    id: card.id,
    startX: event.clientX,
    startY: event.clientY,
    startCardX: card.x,
    startCardY: card.y,
    halfWidthPercent,
    halfHeightPercent,
    moved: false,
  }

  ;(event.currentTarget as HTMLElement | null)?.setPointerCapture?.(event.pointerId)
}

function onPointerMove(event: PointerEvent) {
  const state = dragState.value
  const board = boardRef.value
  if (!state || !board) return

  const card = cards.value.find((item) => item.id === state.id)
  if (!card) return

  const rect = board.getBoundingClientRect()
  const dxPercent = ((event.clientX - state.startX) / rect.width) * 100
  const dyPercent = ((event.clientY - state.startY) / rect.height) * 100

  if (Math.abs(event.clientX - state.startX) > 4 || Math.abs(event.clientY - state.startY) > 4) {
    state.moved = true
  }

  const nextX = state.startCardX + dxPercent
  const nextY = state.startCardY + dyPercent
  card.x = clamp(nextX, state.halfWidthPercent, 100 - state.halfWidthPercent)
  card.y = clamp(nextY, state.halfHeightPercent, 100 - state.halfHeightPercent)
}

function onPointerUp() {
  const state = dragState.value
  if (!state) return

  if (!state.moved) {
    const card = cards.value.find((item) => item.id === state.id)
    if (card) expandedImage.value = card
  }

  dragState.value = null
}

function closeExpandedImage() {
  expandedImage.value = null
}

function onImageLoad(card: WorkCard, event: Event) {
  const image = event.target as HTMLImageElement | null
  if (!image || image.naturalHeight === 0) return
  card.ratio = image.naturalWidth / image.naturalHeight
}

function getCardWidth(ratio: number) {
  if (ratio >= 1.15) return 'clamp(190px, 28vw, 420px)'
  if (ratio >= 0.9) return 'clamp(165px, 22vw, 320px)'
  return 'clamp(140px, 18vw, 280px)'
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeExpandedImage()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <section class="illustrations-stage">
    <div class="intro">
      <h1 class="title">Illustrations</h1>
      <p class="hint">Arrastra las imagenes y haz click para ampliarlas.</p>
    </div>

    <div
      ref="boardRef"
      class="board"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @pointerleave="onPointerUp"
    >
      <button
        v-for="card in cards"
        :key="card.id"
        type="button"
        class="work-card"
        :style="{
          left: `${card.x}%`,
          top: `${card.y}%`,
          zIndex: card.z,
          width: getCardWidth(card.ratio),
          aspectRatio: `${card.ratio}`,
        }"
        @pointerdown.prevent="onPointerDown(card, $event)"
      >
        <img :src="card.src" :alt="card.alt" draggable="false" @load="onImageLoad(card, $event)" />
      </button>
    </div>
  </section>

  <div v-if="expandedImage" class="modal-backdrop" @click.self="closeExpandedImage">
    <img class="modal-image" :src="expandedImage.src" :alt="expandedImage.alt" />
  </div>
</template>

<style scoped>
.illustrations-stage {
  min-height: calc(100vh - 4.5rem);
  position: relative;
  background: #f8f2ef;
  overflow: hidden;
}

.intro {
  padding: clamp(1rem, 2.4vw, 2rem);
  position: relative;
  z-index: 2;
}

.title {
  font-size: clamp(1.8rem, 3.8vw, 3rem);
  font-weight: 700;
  color: #4e0718;
}

.hint {
  margin-top: 0.5rem;
  color: #4e0718;
  opacity: 0.8;
}

.board {
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 1;
}

.work-card {
  position: absolute;
  border-radius: 14px;
  overflow: hidden;
  border: 2px solid rgba(78, 7, 24, 0.2);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
  transform: translate(-50%, -50%);
  touch-action: none;
  cursor: grab;
}

.work-card:active {
  cursor: grabbing;
}

.work-card img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
  pointer-events: none;
  background: rgba(255, 255, 255, 0.5);
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.75);
  display: grid;
  place-items: center;
  padding: 1rem;
}

.modal-image {
  max-width: min(82vw, 760px);
  max-height: 88vh;
  border-radius: 14px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

@media (max-width: 920px) {
  .work-card {
    max-width: 62vw;
  }
}
</style>
