<template>
   <section id="posts">
        <h2 class="text-4xl text-cyan-500 font-bold ">Posts</h2>

        <div class="mt-5 flex justify-center border-2 border-fuchsia-500 rounded-md">
        <RouterLink 
        v-for="slug in slugs"
        :key="slug"
        :to="`/post/${slug}`"
        class="text-xl md:text-2xl font-bold p-4 bg-neutral-800 rounded-md m-5 flex items-center gap-2"
        >

          <span>{{ slug }}</span>

          <img
            src="/assets/click-svgrepo-com.svg"
            alt="click"
            class="w-8 h-8"
          />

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


