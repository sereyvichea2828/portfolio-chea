<script setup>
// Desktop: a collapsible side panel. Smaller screens: a bottom sheet.
import { computed, nextTick, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { Bot, ChevronDown, PanelRightClose, PanelRightOpen } from 'lucide-vue-next';
import AssistantChat from './AssistantChat.vue';
import AssistantTitle from './AssistantTitle.vue';
import AppButton from '../ui/AppButton.vue';
import { useUiStore } from '../../stores/ui.js';

const props = defineProps({ isDesktop: { type: Boolean, required: true } });
const ui = useUiStore();
const route = useRoute();

const open = computed(() => (props.isDesktop ? ui.panelOpen : ui.sheetOpen));
const toggleButton = ref(null);
const chat = ref(null);

async function setOpen(value) {
  if (props.isDesktop) ui.setPanelOpen(value);
  else ui.sheetOpen = value;

  // Move focus with the panel so keyboard users are not left behind.
  await nextTick();
  if (value) chat.value?.focus();
  else toggleButton.value?.$el.focus();
}

// Following a link from a reply should show that page, not leave the sheet over it.
watch(
  () => route.path,
  () => (ui.sheetOpen = false),
);
</script>

<template>
  <!-- Desktop -->
  <aside
    v-if="isDesktop"
    class="flex shrink-0 flex-col border-l border-sp-line bg-sp-surface transition-[width] duration-200"
    :class="open ? 'w-80 xl:w-96' : 'w-14'"
    :aria-label="$t('assistant.title')"
  >
    <template v-if="open">
      <AssistantTitle>
        <AppButton ref="toggleButton" variant="ghost" class="w-10 !px-0" :aria-label="$t('assistant.close')" aria-expanded="true" @click="setOpen(false)">
          <PanelRightClose class="size-4" aria-hidden="true" />
        </AppButton>
      </AssistantTitle>
      <AssistantChat ref="chat" class="min-h-0 flex-1" />
    </template>

    <div v-else class="flex flex-col items-center gap-3 py-3">
      <AppButton ref="toggleButton" variant="primary" class="w-10 !px-0" :aria-label="$t('assistant.open')" aria-expanded="false" @click="setOpen(true)">
        <PanelRightOpen class="size-4" aria-hidden="true" />
      </AppButton>
      <Bot class="size-5 text-sp-primary" aria-hidden="true" />
    </div>
  </aside>

  <!-- Phone and tablet -->
  <template v-else>
    <div class="fixed inset-x-0 bottom-0 z-30 border-t border-sp-line bg-sp-surface p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]" :inert="open || undefined">
      <AppButton ref="toggleButton" variant="primary" class="min-h-12 w-full" :aria-expanded="open" @click="setOpen(true)">
        <Bot class="size-5" aria-hidden="true" />
        {{ $t('assistant.collapsed') }}
      </AppButton>
    </div>

    <div v-if="open" class="fixed inset-0 z-40 bg-black/50" aria-hidden="true" @click="setOpen(false)" />
    <Transition name="sp-sheet">
      <section
        v-if="open"
        class="fixed inset-x-0 bottom-0 z-40 mx-auto flex h-[85dvh] max-w-2xl flex-col rounded-t-2xl border border-sp-line bg-sp-surface shadow-2xl"
        role="dialog"
        aria-modal="true"
        :aria-label="$t('assistant.title')"
        @keydown.esc="setOpen(false)"
      >
        <AssistantTitle>
          <AppButton variant="ghost" class="w-10 !px-0" :aria-label="$t('assistant.close')" @click="setOpen(false)">
            <ChevronDown class="size-5" aria-hidden="true" />
          </AppButton>
        </AssistantTitle>
        <AssistantChat ref="chat" class="min-h-0 flex-1" />
      </section>
    </Transition>
  </template>
</template>
