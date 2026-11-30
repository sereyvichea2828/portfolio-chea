<script setup>
import { Wrench } from 'lucide-vue-next';

defineProps({
  tool: { type: String, required: true },
  label: { type: String, required: true },
});
</script>

<template>
  <span class="inline-flex max-w-full items-start gap-1.5 rounded-lg border border-sp-primary/40 bg-sp-primary-soft px-2 py-1 text-xs">
    <Wrench class="mt-0.5 size-3.5 shrink-0 text-sp-primary" aria-hidden="true" />
    <span class="min-w-0 break-words">
      <span class="sr-only">{{ $t('assistant.toolCall') }}: </span>
      <code class="font-semibold text-sp-primary">{{ tool }}</code> → {{ label }}
    </span>
  </span>
</template>
