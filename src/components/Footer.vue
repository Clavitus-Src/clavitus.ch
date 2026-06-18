<template >
  <footer class="flex flex-warap gap-3 items-center justify-center">
    © {{ year }} Nevio. All rights reserved. 
    <a href="https://github.com/Nevio-Source"><img src="https://github.githubassets.com/favicons/favicon-dark.png" alt="Github"></a>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>