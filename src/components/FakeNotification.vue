<template>
<div
  v-if="message"
  class="fixed bottom-5 right-5 z-50 w-96 p-5 rounded-md bg-neutral-800 border border-zinc-700 text-white shadow-lg transition-all duration-500 font-sans "
  :class="visible ? 'translate-x-0 opacity-100' : 'translate-x-[120%] opacity-0'"
>
  <p class="text-sm text-zinc-400">{{ message.title }}</p>
  <p class="text-lg font-bold text-cyan-500 mt-1">{{ message.headline }}</p>
  <p class="text-base text-zinc-300 mt-1">{{ message.text }}</p>
  <a href="https://www.linuxbeginner.org/linux-for-beginners-start-here/" class="text-base text-green-500 font-bold mt-2 inline-block">{{ message.link }}</a>
</div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const visible = ref(false)
const message = ref(null)

function detectOS() {
  const ua = navigator.userAgent
  if (/Windows/i.test(ua)) return 'Windows'
  if (/Android/i.test(ua)) return 'Android'
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS'
  if (/Mac/i.test(ua)) return 'macOS'
  if (/Linux/i.test(ua)) return 'Linux'
  return 'Unbekannt'
}

const messages = {
  Windows: {
    title: 'Clavitus · System Notification',
    headline: 'Want more time to get things done?',
    text: "Switch to an operating system that doesn't get in your way when you're trying to work.",
    link: 'Switch to Linux →',
  },
  macOS: {
    title: 'Clavitus · Compatibility Assistant',
    headline: 'Are you happy in this relationship?',
    text: 'You deserve an operating system that respects your freedom.',
    link: 'How to leave a toxic OS →',
  },
}

onMounted(() => {
  message.value = messages[detectOS()] || null
  if (!message.value) return
  setTimeout(() => (visible.value = true), 2000)
  setTimeout(() => (visible.value = false), 30000)
})
</script>