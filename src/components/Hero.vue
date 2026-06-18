<template>
  <section class="mt-10">
    <h1 class="text-4xl text-emerald-500 font-bold">Hello Im Nevio :)</h1>
    <h3 class="text-2xl">> Name: Nevio</h3>
    <h3 class="text-2xl">> Age: {{ age }}</h3>
    <h3 class="text-2xl">> Name: Nevio</h3>
    <h3 class="text-2xl">> Apprentice ship: Software Developer</h3>
    <h3 class="text-2xl">> Apprentace-year: 2</h3>
  </section>
</template>
<script setup>
const year = new Date().getFullYear()
const age = year - 2008
</script>