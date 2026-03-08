import Home from "@/pages/home/Home.vue";
import About from "@/pages/about/About.vue";
import Contact from "@/pages/contact/Contact.vue";
import Works from "@/pages/work/Works.vue";
import Design from "@/pages/work/Design.vue";
import Film from "@/pages/work/Film.vue";
import Illustrations from "@/pages/work/Illustrations.vue";
import { createRouter, createWebHashHistory } from "vue-router";
import Webtoon from "@/pages/work/Webtoon.vue";



export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/about',
      name: 'about',
      component: About
    },
    {
      path: '/contact',
      name: 'contact',
      component: Contact
    },
    {
      path: '/works',
      name: 'works',
      component: Works
    },
    {
      path: '/works/design',
      name: 'works-design',
      component: Design
    },
    {
      path: '/works/film',
      name: 'works-film',
      component: Film
    },
    {
      path: '/works/illustrations',
      name: 'works-illustrations',
      component: Illustrations
    },
        {
      path: '/works/webtoon',
      name: 'works-webtoon',
      component: Webtoon
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})
