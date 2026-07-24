<template >
  <footer class="border-t">
    <div class="flex flex-warap gap-3 items-center justify-center mt-5">
     © {{ year }} Clavitus. All rights reserved. 
     <a href="https://github.com/Clavitus-Src" target="_blank"><img src="https://github.githubassets.com/favicons/favicon-dark.png" alt="Github"></a>
    </div>
    <div class="flex items-center justify-center">
      <a href="/impressum">Impressum</a>
    </div>
    <div class="flex items-center justify-center">
      <iframe style="border: 0px; height: 80px;" src="https://tawaki.sh/navigation"></iframe>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>