<script setup>
import { CircleAlert, CircleCheck, TriangleAlert } from 'lucide-vue-next';

defineProps({ status: { type: String, required: true } });

// Icon and word as well as colour, so status never depends on colour alone.
const STYLES = {
  ok: { icon: CircleCheck, classes: 'bg-sp-ok-soft text-sp-ok' },
  low: { icon: TriangleAlert, classes: 'bg-sp-low-soft text-sp-low' },
  out: { icon: CircleAlert, classes: 'bg-sp-out-soft text-sp-out' },
};
</script>

<template>
  <span class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap" :class="STYLES[status].classes">
    <component :is="STYLES[status].icon" class="size-3.5" aria-hidden="true" />
    {{ $t(`status.${status}`) }}
  </span>
</template>
