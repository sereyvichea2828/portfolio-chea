<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import ChartCard from './ChartCard.vue';
import { axisOptions } from '../../composables/useChart.js';
import { useInventoryStore } from '../../stores/inventory.js';
import { formatDate } from '../../utils/format.js';

const { t, locale } = useI18n();
const inventory = useInventoryStore();

const rows = computed(() =>
  inventory.movementTotals.slice(-30).map((day) => [formatDate(day.date, locale.value), day.in, day.out]),
);

function buildConfig(colors) {
  const line = (label, column, color) => ({
    label,
    data: rows.value.map((row) => row[column]),
    borderColor: color,
    backgroundColor: color,
    borderWidth: 2,
    pointRadius: 0,
    pointHoverRadius: 4,
    // Smooth, without curving above or below the real values.
    cubicInterpolationMode: 'monotone',
  });

  return {
    type: 'line',
    data: {
      labels: rows.value.map((row) => row[0]),
      datasets: [line(t('dashboard.in'), 1, colors.chartIn), line(t('dashboard.out'), 2, colors.chartOut)],
    },
    options: {
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { labels: { color: colors.text, boxWidth: 24, boxHeight: 3 } } },
      scales: { x: axisOptions(colors, { grid: false }), y: { ...axisOptions(colors), beginAtZero: true } },
    },
  };
}
</script>

<template>
  <ChartCard
    :title="$t('dashboard.movement')"
    :description="$t('dashboard.movementSummary')"
    :build-config="buildConfig"
    :columns="[$t('dashboard.date'), $t('dashboard.in'), $t('dashboard.out')]"
    :rows="rows"
  />
</template>
