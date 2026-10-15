<template>
  <div
    ref="scroller"
    class="w-full max-w-full overflow-x-auto rounded-2xl bg-neutral-900 p-5 shadow-sm ring-1 ring-white/5"
  >
    <div v-if="loading" class="py-8 text-center text-sm text-neutral-300">
      Lade Contributions…
    </div>
    <div v-else-if="error" class="py-8 text-center text-sm text-neutral-300">
      Daten konnten nicht geladen werden.
    </div>

    <div v-else class="mx-auto flex w-max flex-col gap-2">


      <!-- Monats-Labels -->
      <div class="relative ml-8 h-4 text-xs text-neutral-300">
        <span
          v-for="label in monthLabels"
          :key="label.col"
          class="absolute top-0"
          :style="{ left: `${label.col * 14}px` }"
        >
          {{ label.text }}
        </span>
      </div>

      <div class="flex gap-2">
        <!-- Wochentag-Labels (Zeile 0 = Sonntag) -->
        <div class="flex w-6 flex-col gap-[3px] text-[10px] leading-[11px] text-neutral-300">
          <span v-for="(d, i) in WEEKDAYS" :key="i" class="h-[11px]">{{ d }}</span>
        </div>

        <!-- Grid -->
        <div class="flex gap-[3px]">
          <div v-for="(week, wi) in weeks" :key="wi" class="flex flex-col gap-[3px]">
            <div
              v-for="(day, di) in week"
              :key="`${wi}-${di}`"
              class="h-[11px] w-[11px] rounded-[3px] transition-transform hover:scale-125"
              :style="{ backgroundColor: levelColor(day?.level) }"
              :title="tooltip(day)"
            />
          </div>
        </div>
      </div>

      <!-- Legende -->
      <div class="ml-8 flex items-center gap-1 pt-1 text-xs text-neutral-300">
        <span>Weniger</span>
        <div
          v-for="lvl in [0, 1, 2, 3, 4]"
          :key="lvl"
          class="h-[10px] w-[10px] rounded-[2px]"
          :style="{ backgroundColor: levelColor(lvl) }"
        />
        <span>Mehr</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, nextTick } from 'vue'

const githubname = "Clavitus-Src"
const loading = ref(true)
const error = ref(false)
const contributions = ref([])
const scroller = ref(null)

const LEVEL_COLORS = ['#2d2d2d', '#ffbebe', '#d87171', '#b65a5a', '#bd3d3d']
const levelColor = (level) => LEVEL_COLORS[level ?? 0]

const WEEKDAYS = ['', 'Mo', '', 'Mi', '', 'Fr', '']
const MONTHS = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']

onMounted(async () => {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(githubname)}?y=last`)
    if (!res.ok) throw new Error('Request failed')
    const data = await res.json()
    if (!data?.contributions?.length) throw new Error('No data')
    contributions.value = data.contributions
  } catch (e) {
    error.value = true
  } finally {
    loading.value = false
    // ans Ende scrollen, da sind die neusten Tage
    await nextTick()
    if (scroller.value) scroller.value.scrollLeft = scroller.value.scrollWidth
  }
})


const weeks = computed(() => {
  const days = contributions.value
  if (!days.length) return []

  const result = []
  let currentWeek = []
  // UTC, sonst kann der Wochentag je nach Zeitzone verrutschen
  const firstDay = new Date(days[0].date).getUTCDay()
  for (let i = 0; i < firstDay; i++) currentWeek.push(null)

  for (const day of days) {
    currentWeek.push(day)
    if (currentWeek.length === 7) {
      result.push(currentWeek)
      currentWeek = []
    }
  }
  if (currentWeek.length) {
    while (currentWeek.length < 7) currentWeek.push(null)
    result.push(currentWeek)
  }
  return result
})

const monthLabels = computed(() => {
  const labels = []
  let lastMonth = null

  weeks.value.forEach((week, wi) => {
    const firstValidDay = week.find(d => d)
    if (!firstValidDay) return
    const month = new Date(firstValidDay.date).getUTCMonth()
    if (month !== lastMonth) {
      labels.push({ text: MONTHS[month], col: wi })
      lastMonth = month
    }
  })

  // Labels weglassen, die weniger als 2 Spalten Platz haben
  return labels.filter((l, i) => {
    const next = labels[i + 1]?.col ?? weeks.value.length
    return next - l.col >= 2
  })
})

function tooltip(day) {
  if (!day) return ''
  const word = day.count === 1 ? 'Contribution' : 'Contributions'
  const date = new Date(day.date).toLocaleDateString('de-CH', { timeZone: 'UTC' })
  return `${day.count} ${word} am ${date}`
}
</script>