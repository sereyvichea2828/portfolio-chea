<script setup>
import { ArrowRight } from 'lucide-vue-next';
import ToolChip from './ToolChip.vue';
import DataUsed from './DataUsed.vue';
import TypingIndicator from './TypingIndicator.vue';
import SuggestionChips from './SuggestionChips.vue';

defineProps({
  message: { type: Object, required: true },
  busy: { type: Boolean, default: false },
});
defineEmits(['pick']);
</script>

<template>
  <div v-if="message.role === 'user'" class="flex justify-end">
    <p class="max-w-[85%] rounded-xl rounded-tr-sm bg-sp-primary px-3 py-2 text-sm break-words text-sp-on-primary">
      <span class="sr-only">{{ $t('assistant.you') }}: </span>{{ message.text }}
    </p>
  </div>

  <div v-else class="space-y-2">
    <span class="sr-only">{{ $t('assistant.assistant') }}:</span>
    <ul v-if="message.steps.length" class="flex flex-col items-start gap-1.5">
      <li v-for="(step, index) in message.steps" :key="index" class="max-w-full">
        <ToolChip :tool="step.tool" :label="step.label" />
      </li>
    </ul>

    <TypingIndicator v-if="!message.done" />
    <div v-else class="space-y-2 rounded-xl rounded-tl-sm bg-sp-surface-muted p-3 text-sm">
      <p>{{ message.text }}</p>
      <ul v-if="message.items?.length" class="list-disc space-y-1 pl-4">
        <li v-for="item in message.items" :key="item" class="break-words">{{ item }}</li>
      </ul>
      <RouterLink v-if="message.link" :to="message.link.to" class="inline-flex min-h-9 items-center gap-1 rounded font-semibold text-sp-primary underline underline-offset-2">
        {{ message.link.label }}
        <ArrowRight class="size-3.5" aria-hidden="true" />
      </RouterLink>
      <DataUsed v-if="message.dataUsed?.length" :lines="message.dataUsed" />
    </div>

    <SuggestionChips v-if="message.done && message.options?.length" :label="$t('assistant.suggestions')" :options="message.options" :disabled="busy" @pick="$emit('pick', $event)" />
  </div>
</template>
