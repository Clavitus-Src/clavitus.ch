import { createRouter, createWebHistory } from 'vue-router'
import Main from '../views/main.vue'
import impressum from '@/views/impressum.vue'
import egg from '@/views/egg.vue'
import posts from '@/views/posts.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: Main
    },
    { path: '/impressum', component: impressum},
    { path: '/easteregg', component: egg},
    { path: '/post/:slug(.*)', component: posts },
    { path: '/post/:slug', component: posts },
    
  ]
})

export default router
