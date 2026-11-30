<script setup>
// A chart plus the same numbers in a hidden table for screen readers.
import { ref } from 'vue';
import BaseCard from '../ui/BaseCard.vue';
import { useChart } from '../../composables/useChart.js';

const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  buildConfig: { type: Function, required: true },
  columns: { type: Array, required: true },
  rows: { type: Array, required: true },
});

const canvas = ref(null);
useChart(canvas, (colors) => props.buildConfig(colors));
</script>

<template>
  <BaseCard :title="title">
    <div class="relative h-64">
      <canvas ref="canvas" role="img" :aria-label="description" />
    </div>
    <div class="sr-only">
      <table>
        <caption>{{ title }}</caption>
        <thead>
          <tr><th v-for="column in columns" :key="column" scope="col">{{ column }}</th></tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row[0]">
            <th scope="row">{{ row[0] }}</th>
            <td v-for="(cell, index) in row.slice(1)" :key="index">{{ cell }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </BaseCard>
</template>
