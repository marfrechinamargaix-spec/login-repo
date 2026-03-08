<script setup lang="ts">
</script>

<template>
  <div class="flex flex-col gap-0">
    <h2 class="m-0 pb-0.5 md:pb-2 text-3xl md:text-4xl lg:text-5xl font-bold text-[#4e0718] leading-none md:leading-tight flex place-content-center transition-all">Sobre mi</h2>
    <section class="relative -mt-1 md:mt-0 bg-[url('/imagenes/idAboutCut.png')] bg-contain bg-no-repeat bg-top md:bg-center h-[46vh] sm:h-[54vh] md:h-[78vh] lg:h-screen w-full text-white font-bold transition-all">
      <div class="flex flex-col absolute top-[8%] right-[6%] md:top-[12%] md:right-[10%] lg:top-[20%] lg:right-[30%] max-w-[70%] md:max-w-md text-[#4e0718]">
        <p class="text-lg md:text-4xl font-bold">Mar Frechina Margaix</p>
        <p class="mt-2 text-sm md:text-base font-medium">Universitat Politécnica de Valencia, Diseño y tecnologías creativas</p>
      </div>
    </section>
    <p class="flex place-content-center text-xl md:text-2xl lg:text-3xl font-bold text-[#4e0718]">Skills</p>
    <div class="flex flex-wrap justify-center gap-3 md:gap-4 lg:gap-5 p-3 md:p-4">
    <div class="flex flex-col items-center group transition-all">
      <img 
      class="w-9 h-9 md:w-12 md:h-12 lg:w-14 lg:h-14 object-contain"
      src="/imagenes/iconos/indesign.svg" 
      alt="">
      <p class="hidden group-hover:block text-xs md:text-l lg:text-xl gap-1 opacity-70">Indesign</p>
    </div>
    <div class="flex flex-col items-center group transition-all">
      <img 
      class="w-9 h-9 md:w-12 md:h-12 lg:w-14 lg:h-14 object-contain"
      src="/imagenes/iconos/illustrator.svg" 
      alt="">
      <p class="hidden group-hover:block text-xs md:text-l lg:text-xl gap-1 opacity-70"> Illustrator</p>
    </div>
    <div class="flex flex-col items-center group transition-all">
      <img 
      class="w-9 h-9 md:w-12 md:h-12 lg:w-14 lg:h-14 object-contain"
      src="/imagenes/iconos/photoshop.svg" 
      alt="">
      <p class="hidden group-hover:block text-xs md:text-l lg:text-xl gap-1 opacity-70"> Photoshop</p>
    </div>
    <div class="flex flex-col items-center group transition-all">
      <img 
      class="w-10 h-10 md:w-13 md:h-13 lg:w-16 lg:h-16 object-contain"
      src="/imagenes/iconos/csp.svg" 
      alt="">
      <p class="hidden group-hover:block text-xs md:text-l lg:text-xl gap-1 opacity-70">Clip Studio Paint</p>
    </div>
    <div class="flex flex-col items-center group transition-all">
      <img 
        class="w-9 h-9 md:w-12 md:h-12 lg:w-14 lg:h-14 object-contain"
        src="/imagenes/iconos/blender.svg" 
        alt="">
      <p class="hidden group-hover:block text-xs md:text-l lg:text-xl gap-1 opacity-70">Blender</p>
    </div>
    <div class="flex flex-col items-center group transition-all">
      <img 
        class="w-9 h-9 md:w-12 md:h-12 lg:w-14 lg:h-14 object-contain"
        src="/imagenes/iconos/davinci.svg" 
        alt="">
      <p class="hidden group-hover:block text-xs md:text-l lg:text-xl gap-1 opacity-70"> Davinci Resolve</p>
    </div>
    <div class="flex flex-col items-center group transition-all">
      <img 
        class="w-9 h-9 md:w-12 md:h-12 lg:w-14 lg:h-14 object-contain"
        src="/imagenes/iconos/vsc.svg" 
        alt="">
      <p class="hidden group-hover:block text-xs md:text-l lg:text-xl gap-1 opacity-70"> Visual Studio Code</p>
    </div>
    </div>
  </div>
</template>

<style scoped>
</style>
