<script setup>
import { computed } from 'vue';
import { ArrowDownUp, ArrowUpNarrowWide } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';
import PageHeader from '../components/ui/PageHeader.vue';
import AppButton from '../components/ui/AppButton.vue';
import FilterSelect from '../components/inventory/FilterSelect.vue';
import InventoryFilters from '../components/inventory/InventoryFilters.vue';
import InventoryTable from '../components/inventory/InventoryTable.vue';
import { useInventoryFilters } from '../composables/useInventoryFilters.js';
import { useInventoryStore } from '../stores/inventory.js';

const { t } = useI18n();
const { filters, sort, rows, sortBy, clear } = useInventoryFilters(useInventoryStore(), t);

// The card layout has no column headings, so it gets its own sort controls.
const sortOptions = computed(() =>
  ['name', 'quantity', 'status', 'category', 'supplier', 'unitCost', 'price', 'sku'].map((value) => ({ value, label: t(`inventory.col.${value}`) })),
);
const directions = computed(() => [
  { value: 'asc', label: t('inventory.ascending') },
  { value: 'desc', label: t('inventory.descending') },
]);
</script>

<template>
  <div class="@container">
    <PageHeader :title="$t('inventory.title')">
      <p class="text-sm text-sp-muted" role="status">{{ $t('inventory.results', { count: rows.length }, rows.length) }}</p>
    </PageHeader>
    <InventoryFilters :filters="filters" />
    <div class="mt-3 grid grid-cols-2 gap-3 @xl:hidden">
      <FilterSelect v-model="sort.key" :label="$t('inventory.sortBy')" :options="sortOptions" :icon="ArrowDownUp" />
      <FilterSelect v-model="sort.direction" :label="$t('inventory.order')" :options="directions" :icon="ArrowUpNarrowWide" />
    </div>

    <InventoryTable v-if="rows.length" class="mt-4" :rows="rows" :sort="sort" @sort="sortBy" />
    <div v-else class="sp-card mt-4 p-8 text-center">
      <p class="mb-3 text-sm text-sp-muted">{{ $t('inventory.empty') }}</p>
      <AppButton @click="clear">{{ $t('inventory.clear') }}</AppButton>
    </div>
  </div>
</template>
