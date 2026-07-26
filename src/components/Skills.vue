<template>
<section id="skills">
  <h2 class="text-4xl text-pink-500 font-bold mb-6">Skills</h2>

  <div class="space-y-4">
    <div
      v-for="project in projects"
      :key="project.title"
      class="grid grid-cols-3 gap-20 md:gap-4"
    >
      <h3 class="font-semibold text-2xl">{{ project.title }}</h3>
      <p class="col-span-2 text-2xl">{{ project.description }}</p>
    </div>
  </div>

  <div class="mt-10 md:flex md:justify-center">
    <img class="w-1/1 md:w-1/5" height="auto" src="https://i.pinimg.com/originals/1a/01/5f/1a015f044ca3b2ab541f7e246913a246.gif?nii=t" alt="cat">
  </div>
</section>
</template>

<script setup>
import { title } from 'process';

const projects = [
  { title: 'Programming Languages', description: 'Python, C#, JavaScript, TypeScript' },
  { title: 'DevOps', description: 'Linux (CLI), Docker, Git, Proxmox, Hetzner' },
  { title: 'Network', description: 'Mikrotik Router/Router OS, Wireguard'},
  { title: 'Security and Privacy', description: 'PGP, AES, K-anonymity, Nmap, Wireshark' },
  { title: 'Currently Learning', description: 'C , Rust' },
]
</script>