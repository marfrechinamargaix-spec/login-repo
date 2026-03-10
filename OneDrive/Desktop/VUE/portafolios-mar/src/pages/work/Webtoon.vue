<script setup lang="ts">
</script>

<template>
  <section class="flex flex-col gap-8 px-5 py-6 md:grid md:grid-cols-2 md:items-start md:gap-6 lg:gap-10">
    <div class="flex flex-col gap-6 md:col-span-1 md:min-w-0 lg:pl-10 pr-10">
      <div class="flex flex-col gap-4">
        <div class="flex items-center gap-10">
          <h1 class="section-title text-[#4e0718] hover:rotate-2">CACHE</h1>
          <a
            class="inline-flex items-center justify-center rounded-2xl bg-[#b9ebde] px-5 py-5 font-bold text-[#4e0718] transition hover:bg-[#135f4b] hover:text-white"
            href="https://www.webtoons.com/en/canvas/cache/list?title_no=808882"
            target="_blank"
            rel="noreferrer"
          >
            READ HERE
          </a>
        </div>
        <p class="text-[#4e0718] text-base md:text-lg leading-relaxed">
          Cache is a mystery thriller webcomic I published on Webtoon Canvas between September 2022 and 2024.
          It is still in a hiatus, but I'm not sure whether I will be finishing it any time soon, if ever.
          Even if it ends unresolved, it was a very important part of my life and development
          as an artist and I am still incredibly proud of the work I put in and the love and attention the story gained over the years.
        </p>
      </div>

      <img
        class="h-auto w-full rounded-2xl object-contain md:max-w-full"
        src="/imagenes/ilustración/ilustracion3.jpg"
        alt="Cache cover"
      />
    </div>

    <div class="flex flex-wrap gap-4 md:hidden">
      <img
        class="h-auto w-full rounded-xl object-contain sm:flex-[1_1_240px] sm:w-auto sm:max-w-105"
        src="/imagenes/webtoon/panel1.png"
        alt="Panel 1"
      />
      <img
        class="h-auto w-full rounded-xl object-contain sm:flex-[1_1_240px] sm:w-auto sm:max-w-105"
        src="/imagenes/webtoon/panel2.png"
        alt="Panel 2"
      />
      <img
        class="h-auto w-full rounded-xl object-contain sm:flex-[1_1_240px] sm:w-auto sm:max-w-105"
        src="/imagenes/webtoon/panel3.png"
        alt="Panel 3"
      />
      <img
        class="h-auto w-full rounded-xl object-contain sm:flex-[1_1_240px] sm:w-auto sm:max-w-105"
        src="/imagenes/webtoon/panel4.png"
        alt="Panel 4"
      />
      <img
        class="h-auto w-full rounded-xl object-contain sm:flex-[1_1_240px] sm:w-auto sm:max-w-105"
        src="/imagenes/webtoon/panel5.png"
        alt="Panel 5"
      />
      <img
        class="h-auto w-full rounded-xl object-contain sm:flex-[1_1_240px] sm:w-auto sm:max-w-105"
        src="/imagenes/webtoon/panel6.png"
        alt="Panel 6"
      />
    </div>

    <div class="hidden md:flex md:flex-col md:items-center md:col-start-2 md:row-start-1 md:row-span-2 md:min-w-0">
      <div class="w-full max-w-full md:h-[70vh] lg:h-230 px-3 overflow-y-auto snap-y snap-mandatory rounded-2xl">
        <img class="w-full h-auto object-contain snap-start" src="/imagenes/webtoon/panel1.png" alt="Panel 1" />
        <img class="w-full h-auto object-contain snap-start" src="/imagenes/webtoon/panel2.png" alt="Panel 2" />
        <img class="w-full h-auto object-contain snap-start" src="/imagenes/webtoon/panel3.png" alt="Panel 3" />
        <img class="w-full h-auto object-contain snap-start" src="/imagenes/webtoon/panel4.png" alt="Panel 4" />
        <img class="w-full h-auto object-contain snap-start" src="/imagenes/webtoon/panel5.png" alt="Panel 5" />
        <img class="w-full h-auto object-contain snap-start" src="/imagenes/webtoon/panel6.png" alt="Panel 6" />
      </div>
    </div>
  </section>
</template>
