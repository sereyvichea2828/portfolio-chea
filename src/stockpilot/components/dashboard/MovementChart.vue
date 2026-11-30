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
  const line = (label, column, color, dash = []) => ({
    label,
    data: rows.value.map((row) => row[column]),
    borderColor: color,
    backgroundColor: color,
    borderDash: dash,
    borderWidth: 2,
    pointRadius: 0,
    pointHoverRadius: 4,
    tension: 0.3,
  });

  return {
    type: 'line',
    data: {
      labels: rows.value.map((row) => row[0]),
      // The dashed line keeps the two series apart without relying on colour.
      datasets: [line(t('dashboard.in'), 1, colors.chartIn, [6, 4]), line(t('dashboard.out'), 2, colors.chartOut)],
    },
    options: {
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { labels: { color: colors.text, boxWidth: 24, boxHeight: 1 } } },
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
