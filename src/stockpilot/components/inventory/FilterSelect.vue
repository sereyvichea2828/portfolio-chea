<script setup>
import { useId } from 'vue';

defineProps({
  label: { type: String, required: true },
  options: { type: Array, required: true },
});
const model = defineModel({ type: String, required: true });
const id = useId();
</script>

<template>
  <div class="min-w-0">
    <label :for="id" class="mb-1 block text-xs font-semibold text-sp-muted">{{ label }}</label>
    <select :id="id" v-model="model" class="sp-field">
      <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
    </select>
  </div>
</template>
