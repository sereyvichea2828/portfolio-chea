<script setup>
// Dropdown in the same design as the portfolio's contact-form dropdown (ProjectTypeSelect).
// Follows the "select-only combobox" keyboard pattern.
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue';
import { Check, ChevronDown } from 'lucide-vue-next';

const props = defineProps({
  label: { type: String, required: true },
  /** [{ value, label, icon? }] */
  options: { type: Array, required: true },
  /** Icon for the closed button, and for options without their own. */
  icon: { type: [Object, Function], required: true },
});
const model = defineModel({ type: String, required: true });

const id = useId();
const root = ref(null);
const isOpen = ref(false);
const activeIndex = ref(0);
const alignRight = ref(false);

const selectedIndex = computed(() => Math.max(props.options.findIndex((o) => o.value === model.value), 0));
const selected = computed(() => props.options[selectedIndex.value]);
const optionId = (index) => `${id}-option-${index}`;

function showActive() {
  nextTick(() => document.getElementById(optionId(activeIndex.value))?.scrollIntoView({ block: 'nearest' }));
}

function open() {
  activeIndex.value = selectedIndex.value;
  // The list can be wider than the button, so open it leftwards near the right edge.
  alignRight.value = root.value.getBoundingClientRect().left + 288 > window.innerWidth;
  isOpen.value = true;
  showActive();
}

const close = () => (isOpen.value = false);

function choose(index) {
  model.value = props.options[index].value;
  close();
}

function moveTo(index) {
  activeIndex.value = Math.min(Math.max(index, 0), props.options.length - 1);
  showActive();
}

function onKeydown(event) {
  if (!isOpen.value) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      open();
    }
    return;
  }

  const actions = {
    ArrowDown: () => moveTo(activeIndex.value + 1),
    ArrowUp: () => moveTo(activeIndex.value - 1),
    Home: () => moveTo(0),
    End: () => moveTo(props.options.length - 1),
    Enter: () => choose(activeIndex.value),
    ' ': () => choose(activeIndex.value),
    Escape: close,
  };
  if (actions[event.key]) {
    event.preventDefault();
    actions[event.key]();
  } else if (event.key === 'Tab') {
    close();
  }
}

function onOutsidePointer(event) {
  if (!root.value?.contains(event.target)) close();
}

watch(isOpen, (value) => {
  if (value) document.addEventListener('pointerdown', onOutsidePointer);
  else document.removeEventListener('pointerdown', onOutsidePointer);
});
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutsidePointer));
</script>

<template>
  <div class="min-w-0">
    <span :id="`${id}-label`" class="mb-1 block text-xs font-semibold text-sp-muted">{{ label }}</span>
    <div ref="root" class="relative">
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        :aria-expanded="isOpen"
        :aria-controls="`${id}-list`"
        :aria-activedescendant="isOpen ? optionId(activeIndex) : undefined"
        :aria-labelledby="`${id}-label ${id}-value`"
        class="flex h-12 w-full items-center gap-2.5 rounded-xl border bg-sp-surface px-2.5 text-left transition-colors"
        :class="isOpen ? 'border-sp-primary ring-2 ring-sp-primary/25' : 'border-sp-line-strong/50 hover:border-sp-line-strong'"
        @click="isOpen ? close() : open()"
        @keydown="onKeydown"
      >
        <span class="grid size-8 shrink-0 place-items-center rounded-lg bg-sp-primary-soft text-sp-ink">
          <component :is="selected.icon ?? icon" class="size-4" aria-hidden="true" />
        </span>
        <span :id="`${id}-value`" class="min-w-0 flex-1 truncate text-sm font-semibold">{{ selected.label }}</span>
        <ChevronDown class="size-4 shrink-0 text-sp-muted transition-transform duration-200" :class="{ 'rotate-180': isOpen }" aria-hidden="true" />
      </button>

      <Transition name="sp-menu">
        <ul
          v-show="isOpen"
          :id="`${id}-list`"
          role="listbox"
          :aria-labelledby="`${id}-label`"
          class="absolute z-30 mt-2 max-h-72 w-max max-w-[min(18rem,calc(100vw-2rem))] min-w-full space-y-0.5 overflow-y-auto overscroll-contain rounded-2xl border border-sp-line bg-sp-surface p-1.5 shadow-xl"
          :class="alignRight ? 'right-0' : 'left-0'"
        >
          <li
            v-for="(option, index) in options"
            :id="optionId(index)"
            :key="option.value"
            role="option"
            :aria-selected="index === selectedIndex"
            class="flex cursor-pointer items-center gap-2.5 rounded-xl px-2 py-2 transition-colors"
            :class="index === activeIndex ? 'bg-sp-primary-soft' : ''"
            @pointermove="activeIndex = index"
            @mousedown.prevent
            @click="choose(index)"
          >
            <span
              class="grid size-8 shrink-0 place-items-center rounded-lg"
              :class="index === selectedIndex ? 'bg-sp-primary text-sp-on-primary' : 'bg-sp-surface-muted text-sp-ink'"
            >
              <component :is="option.icon ?? icon" class="size-4" aria-hidden="true" />
            </span>
            <span class="min-w-0 flex-1 text-sm font-semibold">{{ option.label }}</span>
            <Check class="size-4 shrink-0 text-sp-primary" :class="index === selectedIndex ? 'opacity-100' : 'opacity-0'" aria-hidden="true" />
          </li>
        </ul>
      </Transition>
    </div>
  </div>
</template>
