<template>
    <TextBlock :text="rawContent" :title="title" />
</template>

<script setup>
import { ref, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import TextBlock from '@/components/Text-Block.vue'

const route = useRoute()
const rawContent = ref('')
const title = ref('')

watchEffect(async () => {
  const slug = route.params.slug
  title.value = slug

  const res = await fetch(`/block-posts/${slug}.md`)
  if (res.ok) {
    rawContent.value = await res.text()
  } else {
    rawContent.value = '# 404\nPost nicht gefunden.'
    title.value = 'Nicht gefunden'
  }
})
</script>