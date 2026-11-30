<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { useLocale, type LocalizedText } from '@/composables/useLocale';
import {
  Check,
  ChevronDown,
  Globe,
  Paintbrush,
  ClipboardList,
  Rocket,
  Briefcase,
  MessageCircleQuestion,
  ShoppingCart,
  CirclePlus,
} from 'lucide-vue-next';

const ICONS = {
  website: Globe,
  shop: ShoppingCart,
  feature: CirclePlus,
  design: Paintbrush,
  records: ClipboardList,
  online: Rocket,
  job: Briefcase,
  unsure: MessageCircleQuestion,
} as const;

interface ProjectTypeOption {
  icon: keyof typeof ICONS;
  title: LocalizedText;
  hint: LocalizedText;
}

const props = defineProps<{
  id: string;
  options: readonly ProjectTypeOption[];
}>();

// The selected option's title in the current language
const model = defineModel<string>({ required: true });

const { pick } = useLocale();

const rootRef = ref<HTMLElement | null>(null);
const listRef = ref<HTMLElement | null>(null);
const isOpen = ref(false);
const activeIndex = ref(0);

const selectedIndex = computed(() => {
  const index = props.options.findIndex((option) => pick(option.title) === model.value);
  return Math.max(index, 0);
});
const selected = computed(() => props.options[selectedIndex.value]!);

const optionId = (index: number): string => `${props.id}-option-${index}`;

const scrollActiveIntoView = (): void => {
  nextTick(() => {
    document.getElementById(optionId(activeIndex.value))?.scrollIntoView({ block: 'nearest' });
  });
};

const open = (): void => {
  activeIndex.value = selectedIndex.value;
  isOpen.value = true;
  scrollActiveIntoView();
};

const close = (): void => {
  isOpen.value = false;
};

const toggle = (): void => (isOpen.value ? close() : open());

const choose = (index: number): void => {
  model.value = pick(props.options[index]!.title);
  close();
};

const moveTo = (index: number): void => {
  activeIndex.value = Math.min(Math.max(index, 0), props.options.length - 1);
  scrollActiveIntoView();
};

const onKeydown = (event: KeyboardEvent): void => {
  if (!isOpen.value) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      open();
    }
    return;
  }

  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault();
      moveTo(activeIndex.value + 1);
      break;
    case 'ArrowUp':
      event.preventDefault();
      moveTo(activeIndex.value - 1);
      break;
    case 'Home':
      event.preventDefault();
      moveTo(0);
      break;
    case 'End':
      event.preventDefault();
      moveTo(props.options.length - 1);
      break;
    case 'Enter':
    case ' ':
      event.preventDefault();
      choose(activeIndex.value);
      break;
    case 'Escape':
      event.preventDefault();
      close();
      break;
    case 'Tab':
      close();
      break;
  }
};

const onOutsidePointer = (event: PointerEvent): void => {
  if (!rootRef.value?.contains(event.target as Node)) close();
};

watch(isOpen, (value) => {
  if (value) document.addEventListener('pointerdown', onOutsidePointer);
  else document.removeEventListener('pointerdown', onOutsidePointer);
});

onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutsidePointer));
</script>

<template>
  <div ref="rootRef" class="relative">
    <button
      :id="id"
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      :aria-expanded="isOpen"
      :aria-controls="`${id}-list`"
      :aria-activedescendant="isOpen ? optionId(activeIndex) : undefined"
      class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer focus:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
      :class="isOpen ? 'bg-white border-primary ring-2 ring-primary/20' : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'"
      @click="toggle"
      @keydown="onKeydown"
    >
      <span class="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
        <component :is="ICONS[selected.icon]" class="w-4.5 h-4.5" aria-hidden="true" />
      </span>
      <span class="flex-1 min-w-0 text-sm font-semibold text-slate-900 leading-relaxed">
        {{ pick(selected.title) }}
      </span>
      <ChevronDown
        class="w-4.5 h-4.5 text-slate-500 shrink-0 transition-transform duration-200 motion-reduce:transition-none"
        :class="{ 'rotate-180': isOpen }"
        aria-hidden="true"
      />
    </button>

    <Transition
      enter-active-class="transition duration-150 ease-out motion-reduce:transition-none"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition duration-100 ease-in motion-reduce:transition-none"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <ul
        v-show="isOpen"
        :id="`${id}-list`"
        ref="listRef"
        role="listbox"
        :aria-labelledby="id"
        data-lenis-prevent
        class="absolute z-30 left-0 right-0 mt-2 p-1.5 space-y-0.5 max-h-80 overflow-y-auto overscroll-contain rounded-2xl bg-white border border-slate-200 shadow-xl shadow-slate-900/10"
      >
        <li
          v-for="(option, index) in options"
          :id="optionId(index)"
          :key="option.icon"
          role="option"
          :aria-selected="index === selectedIndex"
          class="flex items-center gap-3 px-2.5 py-2.5 rounded-xl cursor-pointer transition-colors"
          :class="index === activeIndex ? 'bg-primary/10' : ''"
          @pointermove="activeIndex = index"
          @mousedown.prevent
          @click="choose(index)"
        >
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors"
            :class="index === selectedIndex ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600'"
          >
            <component :is="ICONS[option.icon]" class="w-4.5 h-4.5" aria-hidden="true" />
          </span>
          <span class="flex-1 min-w-0">
            <span class="block text-sm font-semibold text-slate-900 leading-relaxed">
              {{ pick(option.title) }}
            </span>
            <span class="block text-xs text-slate-500 leading-relaxed">
              {{ pick(option.hint) }}
            </span>
          </span>
          <Check
            class="w-4.5 h-4.5 text-primary shrink-0"
            :class="index === selectedIndex ? 'opacity-100' : 'opacity-0'"
            aria-hidden="true"
          />
        </li>
      </ul>
    </Transition>
  </div>
</template>
