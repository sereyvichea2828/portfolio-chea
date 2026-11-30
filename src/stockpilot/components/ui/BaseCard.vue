<script setup>
import { useId } from 'vue';

defineProps({ title: { type: String, default: '' } });
const titleId = useId();
</script>

<template>
  <section class="sp-card min-w-0 p-4 sm:p-5" :aria-labelledby="title ? titleId : undefined">
    <div v-if="title" class="mb-4 flex flex-wrap items-center justify-between gap-2">
      <h2 :id="titleId" class="text-base font-semibold">{{ title }}</h2>
      <slot name="actions" />
    </div>
    <slot />
  </section>
</template>
