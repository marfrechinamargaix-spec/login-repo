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
  title: string
  software: string
  description: string
  images?: string[]
}

const cards = ref<WorkCard[]>([
  {
    id: 1,
    src: '/imagenes/ilustración/ilustracion1.jpg',
    alt: 'Illustration 1',
    x: 52,
    y: 24,
    z: 2,
    ratio: 7 / 11,
    title: 'Personal project',
    software: 'Clip Studio Paint',
    description: 'A digital artwork I made to announce Cache going on hiatus indefinitley',
  },
  {
    id: 2,
    src: '/imagenes/ilustración/ilustracion2.jpg',
    alt: 'Illustration 2',
    x: 70,
    y: 28,
    z: 3,
    ratio: 7 / 11,
    title: 'Stakeout',
    software: 'Clip Studio Paint',
    description: 'A digital artwork I made based on two redesigns I did of some old characters',
  },
  {
    id: 3,
    src: '/imagenes/ilustración/ilustracion3.jpg',
    alt: 'Illustration 3',
    x: 58,
    y: 50,
    z: 4,
    ratio: 7 / 11,
    title: 'Cache cover',
    software: 'Clip Studio Paint',
    description: 'Season 2 cover for my webcomic Cache',
  },
  {
    id: 4,
    src: '/imagenes/ilustración/ilustracion4.jpg',
    alt: 'Illustration 4',
    x: 76,
    y: 58,
    z: 5,
    ratio: 7 / 11,
    title: 'Tara yellow',
    software: 'Clip Studio Paint',
    description: 'Digital illustration of a new character I am developing',
  },
  {
    id: 5,
    src: '/imagenes/ilustración/Ytipo.jpg',
    alt: 'Illustration 5',
    x: 20,
    y: 72,
    z: 6,
    ratio: 7 / 11,
    title: 'Shower Hair Typography',
    software: 'Clip Studio Paint',
    description: 'Academic project for my typography course, we had to design three letters around a concept. I chose wet hair stuck on a shower wall',
    images: [
      '/imagenes/ilustración/Ytipo.jpg',
      '/imagenes/ilustración/Gtipo.jpg',
      '/imagenes/ilustración/Wtipo.jpg',
    ],
  },
  {
    id: 6,
    src: '/imagenes/ilustración/cumClau.png',
    alt: 'Illustration 6',
    x: 32,
    y: 60,
    z: 7,
    ratio: 7 / 11,
    title: 'Cumple Claudia',
    software: 'Clip Studio Paint',
    description: 'Birthday drawing I made for my friends 19th birthday based on a picture we took together',
  },
  {
    id: 7,
    src: '/imagenes/ilustración/CARTAS.png',
    alt: 'Proyecto 7',
    x: 40,
    y: 34,
    z: 8,
    ratio: 7 / 11,
    title: 'Vertex Cards',
    software: 'Clip Studio Paint, printed and photgraphed',
    description: 'Academic group project for my second transversal (Courses: Design, Volume, Digital image). We had to design a board game to offer mental health support to communities affected by the October 29th DANA. We chose a fantasy theme that encouraged the players to work through their self-esteem and build community through dialogue. I carried out the card illustrations and character design',
    images: [
      '/imagenes/ilustración/CARTAS.png',
      '/imagenes/ilustración/GLOWUP.jpg',
      '/imagenes/ilustración/GNOMOS.jpg',
      '/imagenes/ilustración/FOMO.jpg',
      '/imagenes/ilustración/NOSTALGIA.jpg',
      '/imagenes/ilustración/INSPIRACION.jpg',
      '/imagenes/ilustración/RIZZLER.jpg',
    ],
  },

])

const boardRef = ref<HTMLElement | null>(null)
const activeProject = ref<WorkCard | null>(null)
const activeImageIndex = ref(0)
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
    if (card) openProject(card)
  }

  dragState.value = null
}

function openProject(project: WorkCard) {
  activeProject.value = project
  activeImageIndex.value = 0
}

function closeProject() {
  activeProject.value = null
  activeImageIndex.value = 0
}

function getProjectImages(project: WorkCard | null) {
  if (!project) return []
  return project.images && project.images.length > 0 ? project.images : [project.src]
}

function getActiveProjectImage() {
  const images = getProjectImages(activeProject.value)
  return images[activeImageIndex.value] ?? images[0] ?? ''
}

function goPrevImage() {
  const images = getProjectImages(activeProject.value)
  if (images.length <= 1) return
  activeImageIndex.value = (activeImageIndex.value - 1 + images.length) % images.length
}

function goNextImage() {
  const images = getProjectImages(activeProject.value)
  if (images.length <= 1) return
  activeImageIndex.value = (activeImageIndex.value + 1) % images.length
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
  if (event.key === 'Escape') closeProject()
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
      <h1 class="title section-title hover:rotate-2">ILLUSTRATIONS</h1>
      <p class="hint">Hold and drag the images or click on them to reveal project details.</p>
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

  <div v-if="activeProject" class="modal-backdrop" @click.self="closeProject">
    <article class="project-modal">
      <button class="close-btn" type="button" @click="closeProject">Exit</button>

      <div class="modal-image-wrap">
        <img class="modal-image" :src="getActiveProjectImage()" :alt="activeProject.alt" />

        <div v-if="getProjectImages(activeProject).length > 1" class="mini-carousel-controls">
          <button type="button" class="carousel-btn" @click="goPrevImage">Previous</button>
          <span class="carousel-counter">
            {{ activeImageIndex + 1 }} / {{ getProjectImages(activeProject).length }}
          </span>
          <button type="button" class="carousel-btn" @click="goNextImage">Next</button>
        </div>
      </div>

      <div class="modal-info">
        <h2>{{ activeProject.title }}</h2>
        <p><strong>Software:</strong> {{ activeProject.software }}</p>
        <p class="description">{{ activeProject.description }}</p>
      </div>
    </article>
  </div>
</template>

<style scoped>
.illustrations-stage {
  min-height: calc(140vh - 4.5rem);
  position: relative;
  background: #b9ebde;
  overflow: hidden;
}

.intro {
  padding: clamp(1rem, 2.4vw, 2rem);
  position: relative;
  z-index: 2;
}

.title {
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
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.project-modal {
  width: min(96vw, 1040px);
  max-height: 90vh;
  background: #fff;
  border-radius: 1rem;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 1rem;
  padding: 1rem;
  position: relative;
  overflow: auto;
}

.close-btn {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  border: none;
  background: #4e0718;
  color: #fff;
  font-size: 0.8rem;
  border-radius: 999px;
  padding: 0.3rem 0.65rem;
  cursor: pointer;
}

.modal-image-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.modal-image {
  width: 100%;
  max-height: 68vh;
  object-fit: contain;
  border-radius: 0.75rem;
  background: #f4f4f4;
}

.mini-carousel-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.7rem;
}

.carousel-btn {
  border: none;
  background: #4e0718;
  color: #fff;
  font-size: 0.8rem;
  border-radius: 999px;
  padding: 0.3rem 0.7rem;
  cursor: pointer;
}

.carousel-counter {
  font-size: 0.8rem;
  color: #4e0718;
  font-weight: 600;
}

.modal-info {
  color: #4e0718;
  padding: 1rem 0.5rem 0.5rem;
}

.modal-info h2 {
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.modal-info p {
  margin: 0 0 0.6rem;
}

.description {
  line-height: 1.45;
  opacity: 0.9;
}

@media (max-width: 920px) {
  .illustrations-stage {
    min-height: calc(170vh - 4.5rem);
  }

  .work-card {
    max-width: 62vw;
  }

  .project-modal {
    grid-template-columns: 1fr;
    padding-top: 2.4rem;
  }
}
</style>
