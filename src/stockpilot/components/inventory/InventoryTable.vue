<script setup>
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-vue-next';
import QuantityEditor from './QuantityEditor.vue';
import StatusBadge from '../ui/StatusBadge.vue';
import { useInventoryStore } from '../../stores/inventory.js';
import { getStatus } from '../../utils/stock.js';
import { formatMoney } from '../../utils/format.js';

const props = defineProps({
  rows: { type: Array, required: true },
  sort: { type: Object, required: true },
});
defineEmits(['sort']);

const inventory = useInventoryStore();

// `show` hides less important columns until there is room for them.
const COLUMNS = [
  { key: 'sku', show: 'hidden @5xl:table-cell' },
  { key: 'name', show: '' },
  { key: 'category', show: 'hidden @6xl:table-cell' },
  { key: 'quantity', show: '', right: true },
  { key: 'reorderLevel', show: 'hidden @2xl:table-cell', right: true },
  { key: 'status', show: '' },
  { key: 'unitCost', show: 'hidden @4xl:table-cell', right: true },
  { key: 'price', show: 'hidden @4xl:table-cell', right: true },
  { key: 'supplier', show: 'hidden @6xl:table-cell' },
];
const cell = Object.fromEntries(COLUMNS.map((c) => [c.key, [c.show, c.right ? 'text-right' : 'text-left']]));

const ariaSort = (key) => (props.sort.key !== key ? 'none' : props.sort.direction === 'asc' ? 'ascending' : 'descending');
const sortIcon = (key) => (props.sort.key !== key ? ArrowUpDown : props.sort.direction === 'asc' ? ArrowUp : ArrowDown);
const priceText = (product) => (product.sellable ? formatMoney(product.price) : '—');
</script>

<template>
  <div class="@container">
    <!-- Wide enough: a table. -->
    <div class="sp-card hidden overflow-x-auto @xl:block">
      <table class="w-full text-sm">
        <caption class="sr-only">{{ $t('inventory.caption') }}</caption>
        <thead class="bg-sp-surface-muted">
          <tr>
            <th v-for="column in COLUMNS" :key="column.key" scope="col" class="px-2.5 py-1" :class="cell[column.key]" :aria-sort="ariaSort(column.key)">
              <button
                type="button"
                class="inline-flex min-h-9 items-center gap-1 rounded text-xs font-semibold text-sp-muted hover:text-sp-ink"
                :class="column.right ? 'flex-row-reverse' : ''"
                @click="$emit('sort', column.key)"
              >
                {{ $t(`inventory.col.${column.key}`) }}
                <component :is="sortIcon(column.key)" class="size-3.5 shrink-0" aria-hidden="true" />
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in rows" :key="product.id" class="border-t border-sp-line">
            <td class="px-2.5 py-2 text-xs whitespace-nowrap text-sp-muted" :class="cell.sku">{{ product.sku }}</td>
            <th scope="row" class="px-2.5 py-2 font-semibold" :class="cell.name">{{ product.name }}</th>
            <td class="px-2.5 py-2" :class="cell.category">{{ $t(`category.${product.category}`) }}</td>
            <td class="px-2.5 py-1.5" :class="cell.quantity"><QuantityEditor :product="product" /></td>
            <td class="px-2.5 py-2 tabular-nums" :class="cell.reorderLevel">{{ product.reorderLevel }}</td>
            <td class="px-2.5 py-2" :class="cell.status"><StatusBadge :status="getStatus(product)" /></td>
            <td class="px-2.5 py-2 tabular-nums" :class="cell.unitCost">{{ formatMoney(product.unitCost) }}</td>
            <td class="px-2.5 py-2 tabular-nums" :class="cell.price">{{ priceText(product) }}</td>
            <td class="px-2.5 py-2" :class="cell.supplier">{{ inventory.supplierById(product.supplierId).name }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Narrow: one card per product. -->
    <ul class="space-y-2 @xl:hidden">
      <li v-for="product in rows" :key="product.id" class="sp-card p-3">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <h2 class="text-sm font-semibold">{{ product.name }}</h2>
            <p class="text-xs text-sp-muted">{{ product.sku }} · {{ $t(`category.${product.category}`) }}</p>
          </div>
          <StatusBadge :status="getStatus(product)" />
        </div>
        <div class="mt-2 flex items-end justify-between gap-3">
          <p class="min-w-0 text-xs text-sp-muted">
            {{ $t('inventory.col.reorderLevel') }}: {{ product.reorderLevel }}<br />
            {{ $t('inventory.col.unitCost') }}: {{ formatMoney(product.unitCost) }} · {{ $t('inventory.col.price') }}: {{ priceText(product) }}<br />
            {{ inventory.supplierById(product.supplierId).name }}
          </p>
          <QuantityEditor :product="product" />
        </div>
      </li>
    </ul>
  </div>
</template>
