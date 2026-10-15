<template>
   <section id="posts">
        <h2 class="text-4xl text-cyan-500 font-bold ">Posts</h2>

        <div class="mt-5 md:flex md:flex-wrap md:gap-1 justify-center border-2 border-neutral-900 rounded-md bg-neutral-900">
        
        <RouterLink 
        v-for="slug in slugs"
        :key="slug"
        :to="`/post/${slug}`"
        class="text-sm md:text-2xl font-bold p-4 bg-neutral-800 rounded-md m-5 flex items-center gap-2"
        >

          <span>{{ slug }}</span>

          <div class="relative w-8 h-8 shrink-0">
            <img src="/assets/click-svgrepo-com.svg" alt="click" class="w-8 h-8">
            <span class="absolute inset-0 rounded-full border-2 border-withe-500 ping-pause pointer-events-none"></span>
          </div>

        </RouterLink>
        </div>
   </section>

</template>
<script setup>
import { ref, onMounted } from 'vue'


const slugs = ref([])

onMounted(async () => {
  const res = await fetch('/block-posts/index.json')
  slugs.value = await res.json()
})
</script>


