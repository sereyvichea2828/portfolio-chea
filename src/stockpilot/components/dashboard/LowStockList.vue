<script setup>
import { computed } from 'vue';
import { ArrowRight } from 'lucide-vue-next';
import BaseCard from '../ui/BaseCard.vue';
import StatusBadge from '../ui/StatusBadge.vue';
import ChangeFlash from '../ui/ChangeFlash.vue';
import { useInventoryStore } from '../../stores/inventory.js';
import { getStatus } from '../../utils/stock.js';

const inventory = useInventoryStore();
// Out of stock first, then the items closest to running out.
const alerts = computed(() => [
  ...inventory.outOfStock,
  ...[...inventory.lowStock].sort((a, b) => a.quantity / a.reorderLevel - b.quantity / b.reorderLevel),
]);
</script>

<template>
  <BaseCard :title="$t('dashboard.alerts')">
    <template #actions>
      <RouterLink to="/stockpilot/reorder" class="inline-flex min-h-9 items-center gap-1 rounded text-sm font-semibold text-sp-primary hover:underline">
        {{ $t('dashboard.viewReorder') }}
        <ArrowRight class="size-4" aria-hidden="true" />
      </RouterLink>
    </template>

    <p v-if="!alerts.length" class="text-sm text-sp-muted">{{ $t('dashboard.noAlerts') }}</p>
    <ul v-else class="grid gap-x-6 @3xl:grid-cols-2">
      <li v-for="item in alerts" :key="item.id" class="relative flex items-center justify-between gap-3 border-t border-sp-line py-2.5">
        <ChangeFlash :product-id="item.id" />
        <span class="min-w-0">
          <span class="block truncate text-sm font-semibold">{{ item.name }}</span>
          <span class="block text-xs text-sp-muted">{{ $t('dashboard.alertLine', { quantity: item.quantity, level: item.reorderLevel }) }}</span>
        </span>
        <StatusBadge :status="getStatus(item)" />
      </li>
    </ul>
  </BaseCard>
</template>
