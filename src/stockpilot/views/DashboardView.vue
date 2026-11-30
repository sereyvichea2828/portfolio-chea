<script setup>
import { Boxes, CircleAlert, DollarSign, TriangleAlert } from 'lucide-vue-next';
import PageHeader from '../components/ui/PageHeader.vue';
import KpiCard from '../components/dashboard/KpiCard.vue';
import MovementChart from '../components/dashboard/MovementChart.vue';
import TopSellersChart from '../components/dashboard/TopSellersChart.vue';
import LowStockList from '../components/dashboard/LowStockList.vue';
import { useInventoryStore } from '../stores/inventory.js';
import { formatMoney, formatNumber } from '../utils/format.js';

const inventory = useInventoryStore();
</script>

<template>
  <div>
    <PageHeader :title="$t('dashboard.title')" />
    <dl class="grid grid-cols-2 gap-3 @3xl:grid-cols-4">
      <KpiCard :label="$t('dashboard.kpi.items')" :value="inventory.products.length" :hint="$t('dashboard.kpi.itemsHint', { units: formatNumber(inventory.totalUnits) })" :icon="Boxes" />
      <KpiCard :label="$t('dashboard.kpi.low')" :value="inventory.lowStock.length" :hint="$t('dashboard.kpi.lowHint')" :icon="TriangleAlert" tone="low" />
      <KpiCard :label="$t('dashboard.kpi.out')" :value="inventory.outOfStock.length" :hint="$t('dashboard.kpi.outHint')" :icon="CircleAlert" tone="out" />
      <KpiCard :label="$t('dashboard.kpi.value')" :value="formatMoney(inventory.totalValue)" :hint="$t('dashboard.kpi.valueHint')" :icon="DollarSign" tone="ok" />
    </dl>
    <div class="mt-4 grid gap-4 @4xl:grid-cols-5">
      <MovementChart class="@4xl:col-span-3" />
      <TopSellersChart class="@4xl:col-span-2" />
    </div>
    <LowStockList class="mt-4" />
  </div>
</template>
