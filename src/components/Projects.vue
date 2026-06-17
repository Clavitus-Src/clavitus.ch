<template>
  <section id="projects" class="border border-2px">
    <div>
      <h2>Projects</h2>
      <div>
        <div
          v-for="project in projects"
          :key="project.title"
          
        >
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
          <a :href="project.link">View Project →</a>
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