<script setup>
// A short highlight over the nearest positioned parent whenever this product's stock changes.
import { useInventoryStore } from '../../stores/inventory.js';

defineProps({ productId: { type: String, required: true } });
const inventory = useInventoryStore();
</script>

<template>
  <!-- A new key re-creates the element, so the animation plays again. -->
  <span v-if="inventory.changes[productId]" :key="inventory.changes[productId]" class="sp-flash pointer-events-none absolute inset-0 rounded-lg" aria-hidden="true" />
</template>
