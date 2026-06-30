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
  background: #171819;
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: #444 #171819;
  box-sizing: border-box;
}

.my-calendar::-webkit-scrollbar {
  height: 6px;
}
.my-calendar::-webkit-scrollbar-thumb {
  background: #444;
  border-radius: 3px;
}

/* Innerer Wrapper darf nie schrumpfen, sonst quetscht es die Boxen */
.my-calendar > div {
  min-width: max-content;
}

/* Jede Box quadratisch mit Abstand - fluid via clamp() */
.my-calendar td.ContributionCalendar-day {
  width: clamp(6px, 1.6vw, 11px) !important;
  height: clamp(6px, 1.6vw, 11px) !important;
  border-radius: 2px !important;
  padding: 0 !important;
  outline: 2px solid #171819 !important;
}

/* Farben */
.my-calendar td[data-level="0"] { background-color: #2d2d2d !important; }
.my-calendar td[data-level="1"] { background-color: #ffbebe !important; }
.my-calendar td[data-level="2"] { background-color: #d87171 !important; }
.my-calendar td[data-level="3"] { background-color: #b65a5a !important; }
.my-calendar td[data-level="4"] { background-color: #bd3d3d !important; }

.my-calendar .sr-only,
.my-calendar a[href^="#"],
.my-calendar .float-right,
.my-calendar .contrib-legend,
.my-calendar div[id^="contribution-graph-legend"],
.my-calendar a[href*="why-are-my-contributions"],
.my-calendar .contrib-footer {
  display: none !important;
}

/* Text (Monate, Wochentage) */
.my-calendar .ContributionCalendar-label {
  color: #888 !important;
  font-size: clamp(8px, 1.8vw, 11px) !important;
}

/* Tabelle selbst */
.my-calendar table {
  border-collapse: separate !important;
  border-spacing: clamp(1px, 0.4vw, 3px) !important;
}

/* Kleine Screens: weniger Padding, Wochentag-Labels ausblenden für mehr Platz */
@media (max-width: 480px) {
  .my-calendar {
    padding: 10px 8px;
    border-radius: 8px;
  }

  .my-calendar .ContributionCalendar-label[x] {
    display: none;
  }
}

/* Sehr kleine Screens: minimal-kompakt */
@media (max-width: 360px) {
  .my-calendar td.ContributionCalendar-day {
    width: 5px !important;
    height: 5px !important;
  }

  .my-calendar table {
    border-spacing: 1px !important;
  }
}
</style>