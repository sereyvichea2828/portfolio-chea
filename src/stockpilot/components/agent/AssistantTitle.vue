<script setup>
import { Bot } from 'lucide-vue-next';
</script>

<template>
  <div class="flex items-center gap-2.5 border-b border-sp-line px-4 py-2.5">
    <Bot class="size-5 shrink-0 text-sp-primary" aria-hidden="true" />
    <div class="min-w-0 flex-1">
      <h2 class="text-sm font-bold">{{ $t('assistant.title') }}</h2>
      <p class="text-xs text-sp-muted">{{ $t('assistant.simulated') }}</p>
    </div>
    <slot />
  </div>
</template>
