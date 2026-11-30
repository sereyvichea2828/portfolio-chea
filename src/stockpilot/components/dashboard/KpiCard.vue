<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  hint: { type: String, default: '' },
  icon: { type: [Object, Function], required: true },
  tone: { type: String, default: 'primary' },
});

const TONES = {
  primary: 'bg-sp-primary-soft text-sp-primary',
  ok: 'bg-sp-ok-soft text-sp-ok',
  low: 'bg-sp-low-soft text-sp-low',
  out: 'bg-sp-out-soft text-sp-out',
};
</script>

<template>
  <div class="sp-card min-w-0 p-4">
    <dt class="flex items-center justify-between gap-2 text-sm font-medium text-sp-muted">
      {{ label }}
      <span class="grid size-8 shrink-0 place-items-center rounded-lg" :class="TONES[tone]">
        <component :is="icon" class="size-4" aria-hidden="true" />
      </span>
    </dt>
    <dd class="mt-2 text-2xl font-bold tabular-nums">{{ value }}</dd>
    <dd class="mt-0.5 text-xs text-sp-muted">{{ hint }}</dd>
  </div>
</template>
