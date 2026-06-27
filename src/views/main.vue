<template>
  <header>
     <Navbar />
  </header>
 
  <main class="flex flex-col gap-24 px-6 py-16">
    <Hero />
    <About />
    <Skills />
    <section class="flex flex-grow gap-100" id="projects">
     <Projects />
     <PrivProjects />
    </section>
    <githubWidget />
    <Contact />
  </main>
  <Footer />
</template>

<script setup>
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