<template>
  <section id="skills" class="py-24 px-6 bg-gray-900 text-white">
    <div class="max-w-3xl mx-auto">
      <h2 class="text-3xl font-bold mb-8">Skills</h2>
      <div class="flex flex-wrap gap-3">
        <span
          v-for="skill in skills"
          :key="skill"
          class="bg-gray-800 px-4 py-2 rounded-full text-sm text-gray-300"
        >
          {{ skill }}
        </span>
      </div>
    </div>
  </section>
</template>

<script setup>
const skills = ['Vue.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Git']
</script>