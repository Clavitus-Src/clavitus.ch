<template >
  <footer class="">
    <div class="flex flex-warap gap-3 items-center justify-center">
     © {{ year }} Clavitus. All rights reserved. 
     <a href="https://github.com/Clavitus-Src" target="_blank"><img src="https://github.githubassets.com/favicons/favicon-dark.png" alt="Github"></a>
    </div>
    <div class="flex items-center justify-center">
      <a href="/impressum">Impressum</a>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>