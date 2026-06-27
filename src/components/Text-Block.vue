<script setup>
 const props = defineProps({
  title: String,
  text: String
})

function copycb() {
    navigator.clipboard.writeText(props.text)
    alert("Text Copied")
}


</script>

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
    <div class="p-8">
      <p class="text-4xl">{{ text }}</p>
    </div>
  </section>

  <section class="mt-20">
    <div class="flex">
        <button class="bg-red-500 p-2 rounded-md text-2xl ml-auto" @click="copycb">Copy</button>
    </div>
  </section>
</template>