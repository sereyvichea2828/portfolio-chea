<script setup>
import { CircleAlert, CircleCheck, X } from 'lucide-vue-next';
import { useUiStore } from '../../stores/ui.js';

const ui = useUiStore();
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 top-28 z-50 flex justify-center px-4 lg:top-16" role="status" aria-live="polite">
    <TransitionGroup name="sp-toast" tag="ul" class="flex w-full max-w-sm flex-col gap-2">
      <li v-for="toast in ui.toasts" :key="toast.id" class="sp-card pointer-events-auto flex items-start gap-2.5 p-3 text-sm shadow-lg">
        <component
          :is="toast.type === 'error' ? CircleAlert : CircleCheck"
          class="mt-0.5 size-4 shrink-0"
          :class="toast.type === 'error' ? 'text-sp-ink' : 'text-sp-primary'"
          aria-hidden="true"
        />
        <p class="flex-1">{{ toast.message }}</p>
        <button type="button" class="-m-1 rounded p-1 text-sp-muted hover:text-sp-ink" :aria-label="$t('toast.dismiss')" @click="ui.dismissToast(toast.id)">
          <X class="size-4" aria-hidden="true" />
        </button>
      </li>
    </TransitionGroup>
  </div>
</template>
