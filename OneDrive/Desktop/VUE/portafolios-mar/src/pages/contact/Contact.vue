<script setup lang="ts">


</script>

<template>
<section id="contactus" class="w-full py-12 bg-[#b9ebde]">

  <div class="container mx-auto max-w-5xl px-4">

    <h2 class="section-title mb-8 text-center text-[#4e0718] hover:rotate-2">LET'S TALK!</h2>
          
    <div class="flex flex-col lg:flex-row gap-8 items-center">

            <!-- Mapa de Google Maps -->
      <div class="flex-col w-full max-w-md mx-auto lg:max-w-140 h-auto rounded-lg overflow-hidden order-1">
        <div class="aspect-square">
         <img src="/imagenes/contact.jpg" alt="">
        </div>
      </div>

            <!-- Formulario -->
    <div class="text-[#4e0718] w-full max-w-md mx-auto lg:max-w-none lg:w-1/2 ">
        <form  class="space-y-6 bg-white p-8 rounded-lg shadow-lg aspect-square">
            <div class="flex flex-col space-y-2">
                  
             <Label for="nomen">Email address</Label>
               <Input 
               id="nomen" 
               required
               class="border-2 rounded-s border-[#b9ebde]"
               />

            </div>
                
          <div class="flex flex-col space-y-2">
              
           <Label for="cognomen">Subject</Label>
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
            Submit
        </Button>
              
        </form>
      </div>
    </div>
  </div>
</section>

</template>

<style scoped>

</style>
