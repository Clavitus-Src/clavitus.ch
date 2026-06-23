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
        <h3 class="text-xl font-semibold text-white">
          
         <a :href="item.link">{{ item.title }}</a> 
          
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
    title: "Passgen_GUI",
    stack: ["C#"],
    link: "https://github.com/Nevio-Source/Passgen_cli",
    date: "26.03.2026 - 23.06.2026",
    description: "GUI Password Generator"
  },

  {
    title: "Passgen_cli",
    stack: ["C#"],
    link: "https://github.com/Nevio-Source/Passgen_cli",
    date: "07.02.2026 - 30.03.2026",
    description: "GUI Password Generator"
  } ,
]
</script>