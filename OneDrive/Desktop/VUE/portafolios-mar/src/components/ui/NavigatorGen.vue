<script setup lang="ts">

import { Menu } from 'lucide-vue-next'

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

import { Toggle } from '@/components/ui/toggle'
import { onMounted, onUnmounted, ref } from 'vue';

interface MenuItems {
    label: string,
    href: string
}

interface Props {
    homeRoute?: string
}

withDefaults(defineProps<Props>(), {
    homeRoute: '/'
})

const menuItems: MenuItems[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Works', href: '/works' },
  { label: 'Contact', href: '/contact' },
]

const isDesktop = ref<boolean>(false)

const videreMenu = ref<boolean>(true)

const handleResize = () => {
    isDesktop.value = window.innerWidth > 640
    if (isDesktop.value) {
      videreMenu.value = true
    }
}

onMounted(()=> {
    handleResize()
    window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

</script>

<template>
    <div>
            
    <Toggle
    class="fixed top-2 right-4 z-[1001] bg-[#4e0718] sm:hidden text-white"
    @click="videreMenu = !videreMenu"
    >
      <Menu />
    </Toggle>

    <nav v-if="videreMenu || isDesktop" class="extra-nav flex flex-col sm:flex-row justify-between px-3 pt-1 pb-1 "> 
        <NavigationMenu>
            <NavigationMenuList class="flex flex-col sm:flex-row">

            <NavigationMenuItem v-for="item in menuItems" :key="item.label">
                <NavigationMenuLink as-child :class="[navigationMenuTriggerStyle(), 'text-md hover:bg-[#4e0718] hover:text-white transition-all']"> <!-- al poner los[] la se puede poner una coma detras y combinar diferentes clases predeterminadas-->
                  <RouterLink :to="item.href">
                    {{ item.label }}
                  </RouterLink>
                </NavigationMenuLink>
            </NavigationMenuItem>
    <!--el # se utiliza para identificar que parte de la pagina web acceder-->

            </NavigationMenuList>
        </NavigationMenu>

    </nav>
  
    </div>
</template>



<style scoped>

.extra-nav {
  background-color: white;
  opacity: 0.7;
  box-shadow: rgba(0, 0, 0, 0.7);
  position: fixed;
  top: 0;
  width: 11rem;
  border-radius: 0 0 1rem 0;
  z-index: 1000;
}

@media (min-width: 640px){
  .extra-nav {
    width: 100%;
    border-radius: 0;
    opacity: 1;
    left: 0;
  }
}

</style>
