<script setup>
defineProps({
  variant: { type: String, default: 'outline' },
});

const VARIANTS = {
  primary: 'bg-sp-primary text-sp-on-primary hover:bg-sp-primary-hover',
  outline: 'border border-sp-line-strong/60 bg-sp-surface text-sp-ink hover:bg-sp-surface-muted',
  ghost: 'text-sp-ink hover:bg-sp-surface-muted',
};
</script>

<template>
  <button
    type="button"
    class="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-3.5 text-sm font-semibold transition-colors disabled:opacity-60"
    :class="VARIANTS[variant]"
  >
    <slot />
  </button>
</template>
