<template>
  <div ref="calendar" class="my-calendar"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import GitHubCalendar from 'github-calendar'
import 'github-calendar/dist/github-calendar-responsive.css'

const githubname = "Clavitus-Src"
const calendar = ref(null)

onMounted(() => {
  GitHubCalendar(calendar.value, githubname, {
    responsive: true,
    tooltips: true,
    global_stats: false,
    cache: 24 * 60 * 60,
    last_n_days: 365,
  })
})
</script>

<style>
.my-calendar {
  padding: 16px;
  border-radius: 12px;
  background: #1a1a1a;
  display: inline-block;
  width: 100%;
}

/* Jede Box quadratisch mit Abstand */
.my-calendar td.ContributionCalendar-day {
  width: 12px !important;
  height: 12px !important;
  border-radius: 3px !important;
  padding: 0 !important;
  outline: 2px solid #171819 !important;
}

/* Farben */
.my-calendar td[data-level="0"] { background-color: #2d2d2d !important; }
.my-calendar td[data-level="1"] { background-color: #ffbebe !important; }
.my-calendar td[data-level="2"] { background-color: #d87171 !important; }
.my-calendar td[data-level="3"] { background-color: #b65a5a !important; }
.my-calendar td[data-level="4"] { background-color: #bd3d3d !important; }

.my-calendar .sr-only {
  display: none !important;

}

/* Oder alle Skip-Links */
.my-calendar a[href^="#"] {
  display: none !important;
}

.my-calendar .float-right {
  display: none !important;
}

/* Legende "Less / More" komplett ausblenden */
.my-calendar .contrib-legend {
  display: none !important;
}

/* Falls der Selektor nicht greift */
.my-calendar div[id^="contribution-graph-legend"] {
  display: none !important;
}

/* "Learn how we count contributions" Link */
.my-calendar a[href*="why-are-my-contributions"] {
  display: none !important;
}

/* Less / More Text */
.my-calendar .contrib-legend {
  display: none !important;
}

/* Kompletter Footer-Bereich */
.my-calendar .contrib-footer {
  display: none !important;
}

/* Text (Monate, Wochentage) */
.my-calendar .ContributionCalendar-label {
  color: #888 !important;
  font-size: 11px !important;
}

/* Tabelle selbst */
.my-calendar table {
  border-collapse: separate !important;
  border-spacing: 3px !important;
}
</style>