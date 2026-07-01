<template>
  <header>
     <Navbar />
  </header>
 
  <main class="flex flex-col gap-24 px-6 py-16">
    <Hero />
    <About />
    <Skills />
    <div class="md:flex md:justify-center">
       <img class="w-1/1 md:w-1/5" height="auto" src="https://i.pinimg.com/originals/1a/01/5f/1a015f044ca3b2ab541f7e246913a246.gif?nii=t" alt="cat">/
    </div>
    <section class="flex flex-col md:flex-row flex-grow gap-6 md:gap-100" id="projects">
     <Projects />
     <PrivProjects />
    </section>
    <githubWidget />
    <post />
    <Contact />
  </main>
  <Footer />
  <easterEgg />
</template>

<script setup>
import post from '@/components/post.vue'
import easterEgg from '@/components/easter-egg.vue'
import Navbar from '../components/Navbar.vue'
import Hero from '../components/Hero.vue'
import About from '../components/About.vue'
import Skills from '../components/Skills.vue'
import Projects from '../components/Projects.vue'
import Contact from '../components/Contact.vue'
import Footer from '../components/Footer.vue'
import PrivProjects from '../components/PrivProjects.vue'
import githubWidget from '../components/github-widget.vue'
</script>