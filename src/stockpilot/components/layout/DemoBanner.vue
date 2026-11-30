<script setup>
import { FlaskConical, RotateCcw } from 'lucide-vue-next';
import { useResetDemo } from '../../composables/useResetDemo.js';

const resetDemo = useResetDemo();
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-sp-primary px-3 py-1.5 text-sp-on-primary">
    <p class="flex items-center gap-2 text-xs font-medium sm:text-sm">
      <FlaskConical class="size-4 shrink-0" aria-hidden="true" />
      {{ $t('app.banner') }}
    </p>
    <button
      type="button"
      class="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-current/50 px-2.5 text-xs font-semibold hover:bg-sp-on-primary/15 focus-visible:outline-sp-on-primary"
      @click="resetDemo"
    >
      <RotateCcw class="size-3.5" aria-hidden="true" />
      {{ $t('app.reset') }}
    </button>
  </div>
</template>
