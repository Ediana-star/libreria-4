import { createRouter, createWebHistory } from 'vue-router'
import Inicio from '@/views/Inicio.vue'
import Generos from '@/views/Generos.vue'
import Listado from '@/views/Listado.vue'
import Libro from '@/views/Libro.vue'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name: 'inicio',
      component: Inicio
    },
    {
      path:'/listado',
      name:'listado',
      component: Listado
    },
    {
      path:'/generos/:nombreGenero',
      name: 'generos',
      component: Generos
    },
    {
      path:'/libro/:isbn',
      name:'libro',
      component: Libro
    }
  ],
})

export default router
