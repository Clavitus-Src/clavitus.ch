<template>
  <section class="mt-10 md:flex md:flex-row md:gap-90 md:justify-start md:items-start flex flex-col justify-center items-center">
    <div>
      <h1 class="text-4xl text-emerald-500 font-bold">Hello I`m Clavitus :)</h1>
      <h3 class="text-2xl">> Name: Clavitus</h3>
      <h3 class="text-2xl">> Age: {{ age }}</h3>
      <h3 class="text-2xl">> Apprenticeship: Software Developer</h3>
      <h3 class="text-2xl">> Apprenticeship year: {{ apprentice_year }}</h3>
      <h3 class="text-2xl">> Language: DE, EN, IT</h3>
    </div>
    <img class="mt-15 w-1/1 md:w-1/3 rounded-full" height="auto" src="/assets/pfp.png" alt="clavitus profiel picture">
  </section>
</template>

<script setup>
import { computed } from 'vue'

const year = new Date().getFullYear()
const age = year - 2008

// Startdatum der Lehre (Unix-Timestamp in Sekunden)
const birth_apprentice = 1753999200

const apprentice_year = computed(() => {
  const startDate = new Date(birth_apprentice * 1000) // in ms umrechnen
  const now = new Date()

  let years = now.getFullYear() - startDate.getFullYear()

  // Falls das "Jubiläum" (Monat/Tag) dieses Jahr noch nicht erreicht wurde, ein Jahr abziehen
  const hasHadAnniversaryThisYear =
    now.getMonth() > startDate.getMonth() ||
    (now.getMonth() === startDate.getMonth() && now.getDate() >= startDate.getDate())

  if (!hasHadAnniversaryThisYear) {
    years -= 1
  }

  // +1, damit man ab Start direkt "1. Lehrjahr" ist statt "0."
  return years + 1
})
</script>