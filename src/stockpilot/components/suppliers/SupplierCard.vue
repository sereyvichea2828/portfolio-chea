<script setup>
import { computed } from 'vue';
import { Clock, Mail, Phone, User } from 'lucide-vue-next';
import StatusBadge from '../ui/StatusBadge.vue';
import LeadTime from './LeadTime.vue';
import { useInventoryStore } from '../../stores/inventory.js';
import { STATUS, getStatus } from '../../utils/stock.js';

const props = defineProps({ supplier: { type: Object, required: true } });
const inventory = useInventoryStore();
const products = computed(() => inventory.products.filter((p) => p.supplierId === props.supplier.id));
const toReorder = computed(() => products.value.filter((p) => getStatus(p) !== STATUS.OK).length);
</script>

<template>
  <article class="sp-card flex min-w-0 flex-col p-4 sm:p-5">
    <h2 class="text-base font-semibold">{{ supplier.name }}</h2>
    <p class="mt-2 inline-flex items-center gap-1.5 self-start rounded-full bg-sp-primary-soft px-2.5 py-1 text-xs font-semibold text-sp-primary">
      <Clock class="size-3.5" aria-hidden="true" />
      <LeadTime :days="supplier.leadTimeDays" />
    </p>

    <h3 class="sr-only">{{ $t('suppliers.contact') }}</h3>
    <ul class="mt-3 space-y-1.5 text-sm text-sp-muted">
      <li class="flex items-center gap-2"><User class="size-4 shrink-0" aria-hidden="true" />{{ supplier.contactPerson }}</li>
      <li class="flex items-center gap-2"><Phone class="size-4 shrink-0" aria-hidden="true" />{{ supplier.phone }}</li>
      <li class="flex items-center gap-2 break-all"><Mail class="size-4 shrink-0" aria-hidden="true" />{{ supplier.email }}</li>
    </ul>

    <div class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-sp-line pt-3">
      <h3 class="text-sm font-semibold">{{ $t('suppliers.products', { count: products.length }, products.length) }}</h3>
      <span v-if="toReorder" class="text-xs font-semibold text-sp-low">{{ $t('suppliers.needsOrder', { count: toReorder }) }}</span>
    </div>
    <ul class="mt-2 space-y-1.5">
      <li v-for="product in products" :key="product.id" class="flex items-center justify-between gap-2 text-sm">
        <span class="min-w-0 truncate">{{ product.name }}</span>
        <StatusBadge :status="getStatus(product)" />
      </li>
    </ul>
  </article>
</template>
