<template>
  <nav class="fixed top-0 left-0 right-0 z-50 backdrop-blur-md text-white">
    <div>
      <span></span>
      <ul class="flex justify-center gap-6 text-2xl py-4 border-b-1">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href">
            {{ link.label }}
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]
</script>