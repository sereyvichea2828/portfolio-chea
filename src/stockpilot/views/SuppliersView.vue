<script setup>
import PageHeader from '../components/ui/PageHeader.vue';
import SupplierCard from '../components/suppliers/SupplierCard.vue';
import { useInventoryStore } from '../stores/inventory.js';

const inventory = useInventoryStore();
</script>

<template>
  <div>
    <PageHeader :title="$t('suppliers.title')" :subtitle="$t('suppliers.fakeNote')" />
    <div class="grid items-start gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
      <SupplierCard v-for="supplier in inventory.suppliers" :key="supplier.id" :supplier="supplier" />
    </div>
  </div>
</template>
