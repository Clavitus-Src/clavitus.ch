<template>
  <section id="contact">
    <h2 class="text-4xl text-amber-400 font-bold">Get In Touch</h2>
    <p class="text-2xl">Want to work together or just say hi?</p>
    <br>
    <div class="flex flex-col gap-4">
      <a :href="`mailto:${bui}`"  class="text-2xl text-cyan-400 underline">{{ bui }}</a>
      <a :href="`mailto:${priv}`" class="text-2xl text-cyan-400 underline">{{ priv }}</a>
    </div>
  </section>
</template>
<script setup>
const priv = "nevio-src@clavitus.ch"

const bui = "Nevio.Pongiluppi@swisscom.com"
</script>