<script setup>
import { nextTick, onMounted, ref, watch } from 'vue';
import ChatMessage from './ChatMessage.vue';
import ChatComposer from './ChatComposer.vue';
import SuggestionChips from './SuggestionChips.vue';
import { useAssistant } from '../../composables/useAssistant.js';

const STARTERS = ['low', 'forecast', 'receive', 'reorder', 'slowest', 'top'];

const { assistant, ask } = useAssistant();
const log = ref(null);
const composer = ref(null);

async function scrollToLatest() {
  await nextTick();
  log.value?.scrollTo({ top: log.value.scrollHeight });
}

watch(() => assistant.messages, scrollToLatest, { deep: true });
onMounted(scrollToLatest);

defineExpose({ focus: () => composer.value?.focus() });
</script>

<template>
  <div class="flex flex-col">
    <div ref="log" class="flex-1 space-y-4 overflow-y-auto p-4" role="log" aria-live="polite" :aria-label="$t('assistant.conversation')" tabindex="0">
      <p class="rounded-xl rounded-tl-sm bg-sp-surface-muted p-3 text-sm">{{ $t('assistant.welcome') }}</p>
      <SuggestionChips v-if="!assistant.messages.length" :label="$t('assistant.suggestions')" :options="STARTERS.map((key) => $t(`agent.chips.${key}`))" @pick="ask" />
      <ChatMessage v-for="message in assistant.messages" :key="message.id" :message="message" :busy="assistant.busy" @pick="ask" />
    </div>
    <ChatComposer ref="composer" :busy="assistant.busy" @send="ask" />
  </div>
</template>
