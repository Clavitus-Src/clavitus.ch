<template>
  <nav class="fixed top-0 left-0 right-0 z-50 backdrop-blur-md text-white">
    <ul class="flex pt-4 md:pt-2 justify-center items-center gap-0.5 md:gap-6 text-l md:text-2xl py-2 border-b">

      <li
        v-for="(link, index) in links"
        :key="link.href"
        class="p-2 rounded-md border-2 border-transparent transition"
        @mouseenter="setColor(index)"
        @mouseleave="resetColor"
        :style="{ borderColor: activeIndex === index ? color : 'transparent' }"
      >
        <a :href="link.href">
          {{ link.label }}
        </a>
      </li>

      <li
        class="p-2 rounded-md border-2 border-transparent transition"
        @mouseenter="setColor('pgp')"
        @mouseleave="resetColor"
        :style="{ borderColor: activeIndex === 'pgp' ? color : 'transparent' }"
      >
        <RouterLink to="/post/info_info@clavitus.ch-0x901A4C716FEC8145-pub.asc">
          PGP
        </RouterLink>
      </li>

      <li
        class="p-2 rounded-md border-2 border-transparent transition"
        @mouseenter="setColor('status')"
        @mouseleave="resetColor"
        :style="{ borderColor: activeIndex === 'status' ? color : 'transparent' }"
      >
        
          <a target="_blank" href="https://status.clavitus.ch/status/dash" >Status</a>
      </li>

    </ul>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const activeIndex = ref(null)
const color = ref('')

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Posts', href: '#posts' },
  { label: 'Contact', href: '#contact' },
]

function getRandomColor() {
  const colors = [
    '#f97316', // orange
    '#eab308', // yellow
    '#84cc16', // lime
    '#14b8a6', // teal
    '#a855f7', // purple
    '#d946ef', // fuchsia
    '#ec4899'  // pink
  ]
  return colors[Math.floor(Math.random() * colors.length)]
}

function setColor(index) {
  activeIndex.value = index
  color.value = getRandomColor()
}

function resetColor() {
  activeIndex.value = null
}
</script>