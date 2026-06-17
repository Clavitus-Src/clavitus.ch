<template>
  <footer class="py-6 px-6 bg-gray-950 text-gray-500 text-center text-sm">
    © {{ year }} Nevio. All rights reserved.
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>