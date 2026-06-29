<template>
  <section>
    <a href="/">
     <p class="text-4xl">↩</p>
    </a>
  </section>
  <section class="flex justify-center text-5xl mb-10">
    <h1>
      {{ title }}
    </h1>
  </section>

  <section class="flex justify-center border-4 border-gray-100 rounded-md">
    <div class="p-8 text-2xl markdown" v-html="renderedText"></div>
  </section>

  <section class="mt-20">
    <div class="flex">
        <button class="bg-red-500 p-2 rounded-md text-2xl ml-auto" @click="copycb">Copy</button>
    </div>
  </section>
</template>

<script setup>
 const props = defineProps({
  title: String,
  text: String
})

function copycb() {
    navigator.clipboard.writeText(props.text)
    alert("Text Copied")
}

import { computed } from 'vue'
import { marked } from 'marked'

const renderedText = computed(() => marked(props.text))

</script>

<style>
.markdown h1 { font-size: 2rem; font-weight: bold; margin-bottom: 1rem; }
.markdown h2 { font-size: 1.5rem; font-weight: bold; margin-bottom: 0.75rem; }
.markdown h3 { font-size: 1.25rem; font-weight: bold; margin-bottom: 0.5rem; }
.markdown p  { margin-bottom: 1.1rem; line-height: 1.7; }
.markdown ul { list-style: disc; padding-left: 1.5rem; margin-bottom: 1rem; }
.markdown ol { list-style: decimal; padding-left: 1.5rem; margin-bottom: 1rem; }
.markdown li { margin-bottom: 0.25rem; }
.markdown code { background: #2d2d2d; padding: 2px 6px; border-radius: 4px; }
.markdown pre  { background: #2d2d2d; padding: 1rem; border-radius: 8px; overflow-x: auto; }
</style>