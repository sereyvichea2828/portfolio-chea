<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import ChartCard from './ChartCard.vue';
import { axisOptions } from '../../composables/useChart.js';
import { useInventoryStore } from '../../stores/inventory.js';

const { t } = useI18n();
const inventory = useInventoryStore();
const rows = computed(() => inventory.topSellers(7, 5).map((seller) => [seller.name, seller.units]));

function buildConfig(colors) {
  return {
    type: 'bar',
    data: {
      labels: rows.value.map((row) => row[0]),
      datasets: [{ label: t('dashboard.unitsSold'), data: rows.value.map((row) => row[1]), backgroundColor: colors.chartOut, borderRadius: 4 }],
    },
    options: {
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        x: { ...axisOptions(colors), beginAtZero: true },
        y: {
          ...axisOptions(colors, { grid: false }),
          // A little extra room so the first letter of long product names is never cut off.
          afterFit: (axis) => (axis.width += 12),
        },
      },
    },
  };
}
</script>

<template>
  <ChartCard
    :title="$t('dashboard.topSellers')"
    :description="$t('dashboard.topSellers')"
    :build-config="buildConfig"
    :columns="[$t('dashboard.product'), $t('dashboard.unitsSold')]"
    :rows="rows"
  />
</template>
