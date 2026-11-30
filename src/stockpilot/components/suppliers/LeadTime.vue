<script setup>
defineProps({ days: { type: Number, required: true } });
</script>

<template>
  <span>{{ $t('suppliers.leadTime', { days }, days) }}</span>
</template>
