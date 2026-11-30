<script setup>
import { Database } from 'lucide-vue-next';

defineProps({ lines: { type: Array, required: true } });
</script>

<template>
  <details class="rounded-lg border border-sp-line bg-sp-surface">
    <summary class="flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-sp-muted">
      <Database class="size-3.5" aria-hidden="true" />
      {{ $t('assistant.dataUsed', { count: lines.length }) }}
    </summary>
    <ul class="max-h-48 space-y-1 overflow-y-auto border-t border-sp-line px-2.5 py-2 text-xs break-words text-sp-muted" tabindex="0">
      <li v-for="(line, index) in lines" :key="index">{{ line }}</li>
    </ul>
  </details>
</template>
