<script setup lang="ts">


</script>

<template>
<section id="contactus" class="w-full py-12 bg-[#b9ebde]">

  <div class="container mx-auto max-w-5xl px-4">

    <h2 class="text-3xl font-bold mb-8 text-center text-[#4e0718]">Contacta conmigo</h2>
          
    <div class="flex flex-col lg:flex-row gap-8 items-center">

            <!-- Mapa de Google Maps -->
      <div class="hidden lg:block flex-col w-full lg:w-1/2 rounded-lg overflow-hidden shadow-lg">
        <div class="aspect-square">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2155710122!2d-73.987844924164!3d40.757985971389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1ses!2ses!4v1710864000000!5m2!1ses!2ses"
            class="w-full h-full rounded-lg"
            :style="{ border: 0 }"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

            <!-- Formulario -->
    <div class="text-[#4e0718] w-full max-w-md mx-auto lg:max-w-none lg:w-1/2 ">
        <form  class="space-y-6 bg-white p-8 rounded-lg shadow-lg aspect-square">
            <div class="flex flex-col space-y-2">
                  
             <Label for="nomen">Name</Label>
               <Input 
               id="nomen" 
               required
               class="border-2 rounded-s border-[#b9ebde]"
               />

            </div>
                
          <div class="flex flex-col space-y-2">
              
           <Label for="cognomen">Last Name</Label>
               <Input id="cognomen" 
               required
                class="border-2 rounded-s border-[#b9ebde]"
                />

          </div>

            <div class="flex flex-col space-y-2">
                  
             <Label for="mensaje">Message</Label>
               <textarea
               id="mensaje" 
               required
               class="h-40 border-2 rounded-s border-[#b9ebde]"
               ></textarea>
            

            </div>
                

          <Button
            type="submit"
            class="w-full bg-[#b9ebde] hover:bg-[#135f4b] rounded-md hover:text-white text-md mt-4"
            > 
            Enviar solicutud
        </Button>
              
        </form>
      </div>
    </div>
  </div>
</section>

</template>

<style scoped>

</style>