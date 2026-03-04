<script setup lang="ts">
import { Instagram, Mail, MapPin, Phone } from 'lucide-vue-next'
</script>

<template>
<footer class="w-full bg-[#4e0718] text-gray-300 py-12">
   <div class="flex flex-col md:flex-row md:justify-around gap-8 max-w-3xl mx-auto">

    <div class="space-y-4 text-center md:text-left">

      <h3 class="text-xl font-bold text-white">Información de contacto</h3>
            
        <div class="space-y-2">
          <p class="flex items-center gap-2 justify-center md:justify-start">
            <Phone class="w-5 h-5 text-white"/>
            +34 659 98 03 52

          </p>
          <p class="flex items-center gap-2 justify-center md:justify-start">

            <Mail class="text-white h-5 w-5"/> marfrechinamargaix@gmail.com

          </p>
          <p class="flex items-center gap-2 justify-center md:justify-start">

           <MapPin class="text-white h-5 w-5"/> Valencia, Spain

          </p>
        </div>
      </div>

      <!-- Redes sociales -->
      <div class="space-y-4 text-center md:text-left text-gray-400">
        <h3 class="text-xl font-bold text-white">Ver más en</h3>
        <div class="flex gap-4 justify-center">
        
          <Instagram class="text-white h-7 w-5 hover:h-7 hover:w-7"/>
          <span class="font-semibold text-white">@pxlpckl</span>  
        </div>
    </div>
  </div>
</footer>
</template>

<style scoped></style>
