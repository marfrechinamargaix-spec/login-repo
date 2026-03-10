<script setup lang="ts">
import { ref } from 'vue'
import { Slider } from '@/components/ui/slider'

interface BeforeAfterPair {
  before: string
  after: string
  altBefore: string
  altAfter: string
}

interface ProjectSection {
  id: string
  title: string
  role: string
  description: string
  pairs: BeforeAfterPair[]
}

const projects: ProjectSection[] = [
  {
    id: 'el-alquiler',
    title: 'El Alquiler',
    role: 'Rol: Direccion de arte, escenografia y vestuario, correccion de color',
    description:
      'Cortometraje basado en los Objetivos de Desarrollo Sostenible, centrado en el objetivo 1 (fin de la pobreza) y el objetivo 10 (reduccion de desigualdades).',
    pairs: [
      {
        before: '/imagenes/audiovisual/color1before.png',
        after: '/imagenes/audiovisual/color1after.png',
        altBefore: 'Color 1 antes',
        altAfter: 'Color 1 despues',
      },
      {
        before: '/imagenes/audiovisual/color2before.png',
        after: '/imagenes/audiovisual/color2after.png',
        altBefore: 'Color 2 antes',
        altAfter: 'Color 2 despues',
      },
      {
        before: '/imagenes/audiovisual/color3before.png',
        after: '/imagenes/audiovisual/color3after.png',
        altBefore: 'Color 3 antes',
        altAfter: 'Color 3 despues',
      },
    ],
  },
  {
    id: 'celebremos-juntos',
    title: 'Celebremos Juntos',
    role: 'Rol: Direccion, direccion de arte y escenografia, correccion de color',
    description:
      'Spot publicitario de campaña contra el edadismo para promover las relaciones intergeneracionales.',
    pairs: [
      {
        before: '/imagenes/audiovisual/color4before.png',
        after: '/imagenes/audiovisual/color4after.png',
        altBefore: 'Color 4 antes',
        altAfter: 'Color 4 despues',
      },
      {
        before: '/imagenes/audiovisual/color5before.png',
        after: '/imagenes/audiovisual/color5after.png',
        altBefore: 'Color 5 antes',
        altAfter: 'Color 5 despues',
      },
      {
        before: '/imagenes/audiovisual/color6before.png',
        after: '/imagenes/audiovisual/color6after.png',
        altBefore: 'Color 6 antes',
        altAfter: 'Color 6 despues',
      },
      {
        before: '/imagenes/audiovisual/color7before.png',
        after: '/imagenes/audiovisual/color7after.png',
        altBefore: 'Color 7 antes',
        altAfter: 'Color 7 despues',
      },
    ],
  },
]

const opacityValues = ref<number[][][]>(
  projects.map((project) => project.pairs.map(() => [50])),
)

function getOpacity(projectIndex: number, pairIndex: number) {
  return (opacityValues.value[projectIndex]?.[pairIndex]?.[0] ?? 50) / 100
}

function getOpacityValue(projectIndex: number, pairIndex: number): number[] {
  return opacityValues.value[projectIndex]?.[pairIndex] ?? [50]
}

function setOpacityValue(projectIndex: number, pairIndex: number, nextValue: number[] | undefined) {
  if (!nextValue) return
  if (!opacityValues.value[projectIndex]) return
  if (!opacityValues.value[projectIndex][pairIndex]) return
  opacityValues.value[projectIndex][pairIndex] = nextValue
}
</script>

<template>
  <div class="film-page">
    <div class="intro">
      <h1 class="title section-title hover:rotate-2">FILM</h1>
    </div>

    <section
      v-for="(project, projectIndex) in projects"
      :id="project.id"
      :key="project.id"
      class="project-section"
    >
      <header class="project-header">
        <h1 class="project-title">{{ project.title }}</h1>
        <h2 class="project-role">{{ project.role }}</h2>
        <p class="project-description">{{ project.description }}</p>
      </header>

      <div class="comparison-grid">
        <article
          v-for="(pair, pairIndex) in project.pairs"
          :key="pair.before"
          class="comparison-card"
        >
          <div class="comparison-canvas">
            <img class="comparison-image" :src="pair.before" :alt="pair.altBefore" />

            <div class="after-layer" :style="{ opacity: getOpacity(projectIndex, pairIndex) }">
              <img class="comparison-image" :src="pair.after" :alt="pair.altAfter" />
            </div>

            <span class="label-before">Antes</span>
            <span class="label-after">Despues</span>
          </div>

          <div class="slider-row">
            <span class="slider-label">Antes</span>
            <Slider
              :model-value="getOpacityValue(projectIndex, pairIndex)"
              @update:model-value="setOpacityValue(projectIndex, pairIndex, $event)"
              :min="0"
              :max="100"
              :step="1"
              dir="ltr"
              :inverted="false"
              class="flex-1"
            />
            <span class="slider-label">Despues</span>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.film-page {
  background: #0b0b0b;
  color: #fff;
}

.intro {
  max-width: 72rem;
  margin: 0 auto;
  padding: 1.5rem 1.2rem 0;
}

.title {
  color: white;
}


.project-section {
  min-height: calc(100vh - 4.5rem);
  padding: 1.5rem 1.2rem 2rem;
}

.project-header {
  max-width: 72rem;
  margin: 0 auto 1.5rem;
  display: grid;
  gap: 0.5rem;
}

.project-title {
  font-size: clamp(1.6rem, 2.8vw, 2.5rem);
  font-weight: 500;
  line-height: 1.1;
}

.project-role {
  font-size: clamp(1rem, 1.5vw, 1.25rem);
  color: rgba(255, 255, 255, 0.92);
  font-weight: 600;
}

.project-description {
  color: rgba(255, 255, 255, 0.8);
  max-width: 70ch;
}

.comparison-grid {
  max-width: 72rem;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1.25rem;
}

.comparison-card {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 0.75rem;
  padding: 0.75rem;
}

.comparison-canvas {
  position: relative;
  border-radius: 0.5rem;
  overflow: hidden;
  background: #131313;
}

.comparison-image {
  width: 100%;
  aspect-ratio: 16 / 9;
  display: block;
  object-fit: cover;
}

.after-layer {
  position: absolute;
  inset: 0;
  height: 100%;
  opacity: 0.5;
  transition: opacity 280ms ease;
}

.after-layer .comparison-image {
  height: 100%;
}

.label-before,
.label-after {
  position: absolute;
  top: 0.6rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  background: rgba(0, 0, 0, 0.45);
  padding: 0.2rem 0.45rem;
  border-radius: 0.35rem;
}

.label-before {
  left: 0.6rem;
}

.label-after {
  right: 0.6rem;
}

.slider-row {
  margin-top: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.slider-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.78);
}

.slider-row :deep([data-slot='slider-track']) {
  background: rgba(255, 255, 255, 0.22);
}

.slider-row :deep([data-slot='slider-range']) {
  background: #b9ebde;
}

@media (min-width: 900px) {
  .comparison-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
