<template>
  <footer class="border border-2px">
    © {{ year }} Nevio. All rights reserved.
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>