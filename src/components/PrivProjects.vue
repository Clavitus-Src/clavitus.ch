<template>
  <section id="priv-projects">
    <h2 class="text-4xl text-red-300 font-bold mb-6">Private Projects</h2>

    <div class="relative border-l-2 border-gray-500 ml-4">
      <div
        v-for="item in timeline"
        :key="item.title + item.date"
        class="mb-10 ml-6 relative"
      >
        <!-- Title -->
        <h3 class="text-xl font-semibold text-white flex">
          
         <a :href="item.link" target="_blank" class=" flex gap-2 justify-center items-center">{{ item.title }}<img src="https://github.githubassets.com/favicons/favicon-dark.png" alt="Github"></a> 
          
        </h3>

        <!-- Date -->
        <p class="text-m text-gray-400">
          {{ item.date }}
        </p>

        <!-- Stack -->
        <div v-if="item.stack?.length" class="flex flex-wrap gap-2 mt-2">
          <span
            v-for="tech in item.stack"
            :key="tech"
            class="text-s px-2 py-1 border border-gray-600 rounded text-gray-300"
          >
            {{ tech }}
          </span>
        </div>

        <!-- Description -->
        <p v-if="item.description" class="mt-2 text-gray-300">
          {{ item.description }}
        </p>
      </div>
    </div>
  </section>
</template>


<script setup>
import { ref, onMounted } from 'vue'

const timeline = ref([])

onMounted(async () => {
  const res = await fetch('https://api.github.com/users/Clavitus-Src/repos?sort=updated')
  const repos = await res.json()

  timeline.value = repos.map(repo => ({
    title: repo.name,
    link: repo.html_url,
    date: new Date(repo.created_at).toLocaleDateString('de-CH'),
    stack: repo.language ? [repo.language] : [],
    description: repo.description || ''
  }))
})
</script>
