<template>
  <section id="projects" class="py-24 px-6 bg-gray-950 text-white">
    <div class="max-w-5xl mx-auto">
      <h2 class="text-3xl font-bold mb-10">Projects</h2>
      <div class="grid md:grid-cols-2 gap-6">
        <div
          v-for="project in projects"
          :key="project.title"
          class="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors"
        >
          <h3 class="text-xl font-semibold mb-2">{{ project.title }}</h3>
          <p class="text-gray-400 mb-4">{{ project.description }}</p>
          <a :href="project.link" class="text-blue-400 hover:underline text-sm">View Project →</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const projects = [
  { title: 'Project One', description: 'Short description of what it does.', link: '#' },
  { title: 'Project Two', description: 'Short description of what it does.', link: '#' },
]
</script>