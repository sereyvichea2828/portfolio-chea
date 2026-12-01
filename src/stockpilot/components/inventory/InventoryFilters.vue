<script setup>
import { computed, useId } from 'vue';
import { useI18n } from 'vue-i18n';
import FilterSelect from './FilterSelect.vue';
import { Activity, CircleAlert, CircleCheck, Coffee, Croissant, CupSoda, Cookie, LayoutGrid, Milk, Package, ShoppingBasket, TriangleAlert, Truck } from 'lucide-vue-next';
import { CATEGORIES } from '../../data/shop.js';
import { SUPPLIERS } from '../../data/suppliers.js';
import { STATUS } from '../../utils/stock.js';

// A reactive object owned by the page; this component edits its fields.
const props = defineProps({ filters: { type: Object, required: true } });
const { t } = useI18n();
const searchId = useId();

const withAll = (options) => [{ value: '', label: t('inventory.all') }, ...options];
const CATEGORY_ICONS = { coffeeTea: Coffee, dairy: Milk, bakery: Croissant, drinks: CupSoda, snacks: Cookie, packaging: Package, pantry: ShoppingBasket };
const STATUS_ICONS = { ok: CircleCheck, low: TriangleAlert, out: CircleAlert };
const categories = computed(() => withAll(CATEGORIES.map((value) => ({ value, label: t(`category.${value}`), icon: CATEGORY_ICONS[value] }))));
const statuses = computed(() => withAll(Object.values(STATUS).map((value) => ({ value, label: t(`status.${value}`), icon: STATUS_ICONS[value] }))));
const suppliers = computed(() => withAll(SUPPLIERS.map((s) => ({ value: s.id, label: s.name }))));
</script>

<template>
  <div class="grid grid-cols-2 gap-3 @3xl:grid-cols-4" role="search">
    <div class="col-span-2 @3xl:col-span-1">
      <label :for="searchId" class="mb-1 block text-xs font-semibold text-sp-muted">{{ $t('inventory.search') }}</label>
      <input :id="searchId" v-model="props.filters.search" type="search" class="sp-field h-12 !rounded-xl !border-sp-line-strong/50 hover:!border-sp-line-strong" autocomplete="off" />
    </div>
    <FilterSelect v-model="props.filters.category" :label="$t('inventory.category')" :options="categories" :icon="LayoutGrid" />
    <FilterSelect v-model="props.filters.status" :label="$t('inventory.status')" :options="statuses" :icon="Activity" />
    <FilterSelect v-model="props.filters.supplierId" class="col-span-2 @3xl:col-span-1" :label="$t('inventory.supplier')" :options="suppliers" :icon="Truck" />
  </div>
</template>
