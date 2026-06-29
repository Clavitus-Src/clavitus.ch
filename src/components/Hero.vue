<template>
  <section class="mt-10">
    <h1 class="text-4xl text-emerald-500 font-bold">Hello I`m Clavitus :)</h1>
    <h3 class="text-2xl">> Name: Clavitus</h3>
    <h3 class="text-2xl">> Age: {{ age }}</h3>
    <h3 class="text-2xl">> Apprenticeship: Software Developer</h3>
    <h3 class="text-2xl">> Apprenticeship year: 1</h3>
    <img class="mt-15" width="15%" height="auto" src="https://img1.picmix.com/output/stamp/normal/9/7/6/1/2391679_c54c1.gif" alt="cat">
  
  </section>
</template>
<script setup>
const year = new Date().getFullYear()
const age = year - 2008
</script>