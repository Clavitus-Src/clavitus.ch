<template>
  <img :src="'https://ghchart.rshah.org/' + githubname" alt="GitHub Contributions" />
  <div class="flex flex-warap gap-3 items-center justify-center">
    <img :src="'https://github-readme-stats.vercel.app/api?username=' + githubname + '&show_icons=true'" />
  </div>
</template>

<script setup>
const githubname = "Nevio-Source"
</script>