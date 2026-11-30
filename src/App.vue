<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router';
import PortfolioLayout from '@/PortfolioLayout.vue';

// Standalone pages (the StockPilot demo) skip the portfolio navbar, footer and scroll tracking.
const route = useRoute();
</script>

<template>
  <RouterView v-if="route.meta.standalone" />
  <PortfolioLayout v-else />
</template>
