<template>
  <section id="skills" class="border border-2px">
    <div>
      <h2>Skills</h2>
      <div>
        <span
          v-for="skill in skills"
          :key="skill"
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