<template>
  <footer>
    © {{ year }} Nevio. All rights reserved.
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>