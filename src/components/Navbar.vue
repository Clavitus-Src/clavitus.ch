<template>
  <nav class="fixed top-0 left-0 right-0 z-50 backdrop-blur-md text-white">
    <div>
      <ul class="flex justify-center gap-6 text-2xl py-4 border-b-1">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href">
            {{ link.label }}
          </a>
        </li>
        <li>
          <RouterLink to="/post/info_info@clavitus.ch-0x901A4C716FEC8145-pub.asc">PGP</RouterLink>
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
  { label: 'Posts', href: '#posts'},
  { label: 'Contact', href: '#contact' },
  { label: 'PGP', href: '/info_info@clavitus.ch-0x901A4C716FEC8145-pub.asc'},
]
</script>