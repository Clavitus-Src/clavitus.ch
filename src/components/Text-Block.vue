<template>
  <section>
    <a href="/">
      <p class="text-3xl md:text-4xl p-2">↩</p>
    </a>
  </section>
  <section class="flex justify-center text-3xl md:text-5xl mb-6 md:mb-10 px-4 text-center">
    <h1>
      {{ title }}
    </h1>
  </section>
  <section class="flex justify-center md:border-4 border-gray-100 rounded-md mx-2 md:mx-0">
    <div class="p-4 md:p-8 text-lg md:text-2xl markdown w-full md:w-auto" v-html="renderedText"></div>
  </section>
  <section class="mt-10 md:mt-20 mb-6 px-2 md:px-0">
    <div class="flex">
      <button class="bg-red-500 p-2 rounded-md text-xl md:text-2xl ml-auto active:bg-red-600" @click="copycb">Copy</button>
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

@media (max-width: 768px) {
  .markdown h1 { font-size: 1.6rem; margin-bottom: 0.8rem; }
  .markdown h2 { font-size: 1.3rem; margin-bottom: 0.6rem; }
  .markdown h3 { font-size: 1.1rem; margin-bottom: 0.4rem; }
  .markdown p  { margin-bottom: 0.9rem; line-height: 1.6; }
  .markdown ul,
  .markdown ol { padding-left: 1.2rem; margin-bottom: 0.8rem; }
  .markdown code { font-size: 0.85em; padding: 1px 4px; word-break: break-word; }
  .markdown pre  { padding: 0.75rem; font-size: 0.85em; -webkit-overflow-scrolling: touch; }
}

@media (max-width: 480px) {
  .markdown h1 { font-size: 1.4rem; }
  .markdown h2 { font-size: 1.2rem; }
  .markdown h3 { font-size: 1.05rem; }
  .markdown ul,
  .markdown ol { padding-left: 1rem; }
}
</style>