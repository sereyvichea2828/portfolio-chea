<script setup>
defineProps({
  options: { type: Array, required: true },
  label: { type: String, required: true },
  disabled: { type: Boolean, default: false },
});
defineEmits(['pick']);
</script>

<template>
  <ul class="flex flex-wrap gap-2" :aria-label="label">
    <li v-for="option in options" :key="option">
      <button
        type="button"
        class="min-h-9 rounded-full border border-sp-line-strong/60 bg-sp-surface px-3 py-1.5 text-left text-xs font-medium transition-colors hover:border-sp-primary hover:bg-sp-primary-soft disabled:opacity-60"
        :disabled="disabled"
        @click="$emit('pick', option)"
      >
        {{ option }}
      </button>
    </li>
  </ul>
</template>
