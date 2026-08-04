<template>
  <div class="w-full max-w-full overflow-x-auto rounded-2xl bg-neutral-900 p-5 shadow-sm ring-1 ring-white/5">
    <div v-if="loading" class="py-8 text-center text-sm text-neutral-500">
      Lade Contributions…
    </div>
    <div v-else-if="error" class="py-8 text-center text-sm text-neutral-500">
      Daten konnten nicht geladen werden.
    </div>

    <div v-else class="flex justify-center">
      <div class="inline-flex min-w-max flex-col gap-2">
        <!-- Monats-Labels -->
        <div class="ml-8 flex text-[11px] text-neutral-500">
          <span
            v-for="(label, i) in monthLabels"
            :key="i"
            class="shrink-0"
            :style="{ width: `${label.span * 14}px` }"
          >
            {{ label.text }}
          </span>
        </div>

        <div class="flex gap-2">
          <!-- Wochentag-Labels -->
          <div class="flex w-6 flex-col justify-between py-[1px] text-[10px] text-neutral-500">
            <span>Mo</span>
            <span>Mi</span>
            <span>Fr</span>
          </div>

          <!-- Grid -->
          <div class="flex gap-[3px]">
            <div v-for="(week, wi) in weeks" :key="wi" class="flex flex-col gap-[3px]">
              <div
                v-for="(day, di) in week"
                :key="`${wi}-${di}`"
                class="h-[11px] w-[11px] rounded-[3px] transition-transform hover:scale-125"
                :style="{ backgroundColor: levelColor(day?.level) }"
                :title="day ? `${day.count} Contributions am ${day.date}` : ''"
              />
            </div>
          </div>
        </div>

        <!-- Legende -->
        <div class="ml-8 flex items-center gap-1 pt-1 text-[11px] text-neutral-500">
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
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'

const githubname = "Clavitus-Src"
const loading = ref(true)
const error = ref(false)
const contributions = ref([])

const LEVEL_COLORS = ['#2d2d2d', '#ffbebe', '#d87171', '#b65a5a', '#bd3d3d']
const levelColor = (level) => LEVEL_COLORS[level ?? 0]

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
  }
})

const weeks = computed(() => {
  const days = contributions.value
  if (!days.length) return []

  const result = []
  let currentWeek = []
  const firstDay = new Date(days[0].date).getDay()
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

const MONTHS = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']
const monthLabels = computed(() => {
  const labels = []
  let lastMonth = null

  weeks.value.forEach((week) => {
    const firstValidDay = week.find(d => d)
    if (!firstValidDay) {
      if (labels.length) labels[labels.length - 1].span++
      return
    }
    const month = new Date(firstValidDay.date).getMonth()
    if (month !== lastMonth) {
      labels.push({ text: MONTHS[month], span: 1 })
      lastMonth = month
    } else {
      labels[labels.length - 1].span++
    }
  })

  return labels
})
</script>