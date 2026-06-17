<template>
  <nav class="fixed top-0 w-full bg-gray-900/80 backdrop-blur-md text-white z-50">
    <div class="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
      <span class="font-bold text-lg">Nevio.dev</span>

      <ul class="flex gap-6 text-sm">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href" class="hover:text-blue-400 transition-colors">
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