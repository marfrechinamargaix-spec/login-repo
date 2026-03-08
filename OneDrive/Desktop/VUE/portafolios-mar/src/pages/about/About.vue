<script setup lang="ts">
import { Progress } from '@/components/ui/progress'
</script>

<template>
  <div class="flex flex-col gap-0">
    <h2 class="m-0 pb-0.5 md:pb-2 text-3xl md:text-4xl lg:text-5xl font-bold text-[#4e0718] leading-none md:leading-tight flex place-content-center transition-all">Sobre mi</h2>
    <section class="-mt-1 md:mt-0 bg-[url('/imagenes/idAboutCut.png')] bg-contain bg-no-repeat bg-top md:bg-center h-[46vh] sm:h-[54vh] md:h-[78vh] lg:h-screen w-full text-white font-bold transition-all flex items-center justify-end px-[5%] md:px-[8%] lg:px-[10%]">
      <div class="flex flex-col w-[min(60vw,560px)] text-[#4e0718]">
        <p class="text-lg md:text-4xl font-bold">Mar Frechina Margaix</p>
        <p class="mt-2 text-sm md:text-base font-medium">Universitat Politécnica de Valencia, Diseño y tecnologías creativas</p>
      </div>
    </section>
    <p class="flex place-content-center text-xl md:text-2xl lg:text-3xl font-bold text-[#4e0718] mt-2">Skills</p>
    <div class="w-full max-w-4xl mx-auto space-y-4 px-3 pb-5">
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2 min-w-[170px]">
          <img class="w-9 h-9 md:w-12 md:h-12 object-contain" src="/imagenes/iconos/indesign.svg" alt="Indesign">
          <p class="text-sm md:text-base text-[#4e0718] font-medium">Indesign</p>
        </div>
        <Progress :model-value="90" class="h-2.5 md:h-3 flex-1" />
      </div>

      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2 min-w-[170px]">
          <img class="w-9 h-9 md:w-12 md:h-12 object-contain" src="/imagenes/iconos/illustrator.svg" alt="Illustrator">
          <p class="text-sm md:text-base text-[#4e0718] font-medium">Illustrator</p>
        </div>
        <Progress :model-value="85" class="h-2.5 md:h-3 flex-1" />
      </div>

      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2 min-w-[170px]">
          <img class="w-9 h-9 md:w-12 md:h-12 object-contain" src="/imagenes/iconos/photoshop.svg" alt="Photoshop">
          <p class="text-sm md:text-base text-[#4e0718] font-medium">Photoshop</p>
        </div>
        <Progress :model-value="80" class="h-2.5 md:h-3 flex-1" />
      </div>

      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2 min-w-[170px]">
          <img class="w-10 h-10 md:w-12 md:h-12 object-contain" src="/imagenes/iconos/csp.svg" alt="Clip Studio Paint">
          <p class="text-sm md:text-base text-[#4e0718] font-medium">Clip Studio Paint</p>
        </div>
        <Progress :model-value="75" class="h-2.5 md:h-3 flex-1" />
      </div>

      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2 min-w-[170px]">
          <img class="w-9 h-9 md:w-12 md:h-12 object-contain" src="/imagenes/iconos/blender.svg" alt="Blender">
          <p class="text-sm md:text-base text-[#4e0718] font-medium">Blender</p>
        </div>
        <Progress :model-value="60" class="h-2.5 md:h-3 flex-1" />
      </div>

      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2 min-w-[170px]">
          <img class="w-9 h-9 md:w-12 md:h-12 object-contain" src="/imagenes/iconos/davinci.svg" alt="Davinci Resolve">
          <p class="text-sm md:text-base text-[#4e0718] font-medium">Davinci Resolve</p>
        </div>
        <Progress :model-value="72" class="h-2.5 md:h-3 flex-1" />
      </div>

      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2 min-w-[170px]">
          <img class="w-9 h-9 md:w-12 md:h-12 object-contain" src="/imagenes/iconos/vsc.svg" alt="Visual Studio Code">
          <p class="text-sm md:text-base text-[#4e0718] font-medium">Visual Studio Code</p>
        </div>
        <Progress :model-value="65" class="h-2.5 md:h-3 flex-1" />
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
