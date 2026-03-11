<script setup lang="ts">
import { ref } from 'vue'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

interface DesignProject {
  id: number
  title: string
  software: string
  description: string
  cover: string
  images: string[]
}

const projects: DesignProject[] = [
  {
    id: 1,
    title: 'Crefad',
    software: 'Indesign + Photoshop',
    description:
      'Group project for Typography course. Designing a poster and logo for a conference on digital fabrication',
    cover: '/imagenes/diseño/crefad.png',
    images: ['/imagenes/diseño/crefad.png'],
  },
  {
    id: 2,
    title: 'Maastricht Hoodie Design',
    software: 'Clip Studio Paint + Indesign',
    description:
      'Hoodie design for the Maastricht University Science Programme. The challenge was integrating the disciplines of Biology, Chemistry and Physics all in one cohesive design',
    cover: '/imagenes/diseño/maastricht hoodie design.jpg',
    images: ['/imagenes/diseño/maastricht hoodie design.jpg'],
  },
  {
    id: 3,
    title: 'Avaricia',
    software: 'Indesign + Photoshop',
    description:
      'Project in pairs for Design Elements course. Designing a poster for the play Siete by Alejandra Winkler. We were asigned the deadly sin of Greed. The design revolved around the image of the magpie for its love of shiny things',
    cover: '/imagenes/diseño/avaricia.jpeg',
    images: ['/imagenes/diseño/avaricia.jpeg'],
  },
]

const activeProject = ref<DesignProject | null>(null)
const activeZoomSrc = ref<string | null>(null)

function openProject(project: DesignProject) {
  activeProject.value = project
}

function closeProject() {
  activeProject.value = null
}

function openZoom(src: string) {
  activeZoomSrc.value = src
}

function closeZoom() {
  activeZoomSrc.value = null
}
</script>

<template>
  <section class="px-5 py-6">
    <div class="flex items-center justify-between">
      <h1 class="section-title text-[#4e0718] hover:rotate-2">Design</h1>
    </div>

    <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <Sheet v-for="project in projects" :key="project.id">
        <SheetTrigger class="hidden md:block">
          <div
            class="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#4e0718]/20 bg-white/60 text-left transition hover:-translate-y-1 hover:shadow-lg"
          >
            <img
              class="w-full aspect-[3/4] object-contain bg-white"
              :src="project.cover"
              :alt="project.title"
            />
            <div class="flex-1 px-4 py-3">
              <h2 class="text-lg font-semibold text-[#4e0718]">{{ project.title }}</h2>
              <p class="mt-1 text-sm text-[#4e0718]/70">Click to view details</p>
            </div>
          </div>
        </SheetTrigger>

        <button
          type="button"
          class="md:hidden group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#4e0718]/20 bg-white/60 text-left transition hover:-translate-y-1 hover:shadow-lg"
          @click="openProject(project)"
        >
          <img
            class="w-full aspect-[3/4] object-contain bg-white"
            :src="project.cover"
            :alt="project.title"
          />
          <div class="flex-1 px-4 py-3">
            <h2 class="text-lg font-semibold text-[#4e0718]">{{ project.title }}</h2>
            <p class="mt-1 text-sm text-[#4e0718]/70">Tap to view details</p>
          </div>
        </button>

        <SheetContent class="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle class="text-[1.4rem] font-bold text-[#4e0718]">
              {{ project.title }}
            </SheetTitle>
          </SheetHeader>
          <div class=" ml-3 mt-3 text-[#4e0718]">
            <p class="text-sm md:text-base font-medium">
              <strong>Software:</strong> {{ project.software }}
            </p>
            <p class="mt-2 leading-[1.45] text-[#4e0718]/90">
              {{ project.description }}
            </p>
          </div>

          <div class="ml-3 mt-6 flex flex-wrap gap-3">
            <img
              v-for="(img, idx) in project.images"
              :key="`${project.id}-${idx}`"
              class="h-full w-auto cursor-zoom-in rounded-xl border border-[#4e0718]/15 bg-white object-contain transition hover:scale-[1.02] sm:w-[calc(50%-0.375rem)]"
              :src="img"
              :alt="`${project.title} ${idx + 1}`"
              @click="openZoom(img)"
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  </section>

  <div v-if="activeProject" class="fixed inset-0 z-50 bg-black/60 p-4 md:hidden">
    <article class="mx-auto mt-4 w-full max-w-md rounded-2xl bg-white p-4">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-semibold text-[#4e0718]">{{ activeProject.title }}</h2>
        <button
          type="button"
          class="rounded-full bg-[#4e0718] px-3 py-1 text-xs font-semibold text-white"
          @click="closeProject"
        >
          Exit
        </button>
      </div>
      <p class="mt-2 text-sm font-medium text-[#4e0718]">
        <strong>Software:</strong> {{ activeProject.software }}
      </p>
      <p class="mt-2 text-sm leading-[1.45] text-[#4e0718]/90">
        {{ activeProject.description }}
      </p>
      <div class="mt-4 flex flex-col gap-3">
        <img
          v-for="(img, idx) in activeProject.images"
          :key="`${activeProject.id}-m-${idx}`"
          class="w-full cursor-zoom-in rounded-xl border border-[#4e0718]/15 bg-white object-contain transition hover:scale-[1.02]"
          :src="img"
          :alt="`${activeProject.title} ${idx + 1}`"
          @click="openZoom(img)"
        />
      </div>
    </article>
  </div>

  <div
    v-if="activeZoomSrc"
    class="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
    @click.self="closeZoom"
  >
    <button
      type="button"
      class="absolute right-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#4e0718]"
      @click="closeZoom"
    >
      Exit
    </button>
    <img
      class="max-h-[85vh] w-auto max-w-[90vw] rounded-2xl bg-white object-contain"
      :src="activeZoomSrc"
      alt="Zoomed design"
    />
  </div>
</template>
