<template>
  <div class="inline-flex items-center gap-1 rounded-xl rounded-tl-sm bg-sp-surface-muted px-3 py-3">
    <span class="sr-only">{{ $t('assistant.typing') }}</span>
    <span v-for="dot in 3" :key="dot" class="size-1.5 animate-bounce rounded-full bg-sp-muted" :style="{ animationDelay: `${dot * 120}ms` }" aria-hidden="true" />
  </div>
</template>
