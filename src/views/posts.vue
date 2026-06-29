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

  // block-posts zuerst
  let res = await fetch(`/block-posts/${slug}.md`)
  let text = await res.text()
  if (res.ok && !text.includes('<!DOCTYPE html>')) {
    rawContent.value = text
    return
  }

  // keys Ordner
  res = await fetch(`/keys/${slug}`)
  text = await res.text()
  if (res.ok && !text.includes('<!DOCTYPE html>')) {
    rawContent.value = text
    return
  }

  rawContent.value = '# 404\nPost nicht gefunden.'
  title.value = 'Nicht gefunden'
})
</script>