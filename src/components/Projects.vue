<template>
  <section id="projects">
    <h2 class="text-4xl text-red-600 font-bold mb-6">Projects</h2>

    <div class="relative border-l-2 border-gray-500 ml-4">
      <div
        v-for="item in timeline"
        :key="item.title + item.date"
        class="mb-10 ml-6 relative"
      >
        <!-- Dot -->
        <span
          class="absolute -left-[7px] top-2 w-3 h-3 bg-red-500 rounded-full"
        ></span>

        <!-- Title -->
        <h3 class="text-xl font-semibold text-white">
          {{ item.title }}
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
const timeline = [
  {
    title: "Full Stack Developer @ SiteLab",
    stack: ["NestJS", "Vue.js", "Prisma"],
    date: "05.11.2025 - 27.03.2026",
    description: ""
  },
  {
    title: "Internship in ODP Core Team",
    stack: ["Docker", "Ansible", "Git", "Markdown"],
    date: "11.08.2025 - 31.10.2025",
    description: ""
  },
  {
    title: "On Boarding @ DNA",
    stack: ["Python basics"],
    date: "",
    description: "Python basics erlernt"
  }
]
</script>