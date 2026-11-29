<script setup lang="ts">
// Clean architectural studio backdrop: zero WebGL noise, pure porcelain canvas with a whisper-light ambient wash.
</script>

<template>
  <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-canvas" aria-hidden="true">
    <!-- Subtle top architectural ambient wash (soft Pine Mist, non-distracting) -->
    <div
      class="absolute inset-x-0 top-0 h-96 opacity-60"
      style="background: radial-gradient(ellipse 75% 60% at 50% 0%, var(--accent-subtle), transparent 75%)"
    />
  </div>
</template>
