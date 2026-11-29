<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { gsap } from 'gsap';
import type { Project } from '@/types/portfolio';
import { useModalState } from '@/composables/useModalState';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useLocale } from '@/composables/useLocale';
import { X, ArrowUpRight, Github } from 'lucide-vue-next';

interface OriginRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface Props {
  project: Project | null;
  isOpen: boolean;
  originRect?: OriginRect | null;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const { registerModal } = useModalState();
const { isReducedMotion } = useReducedMotion();
const { isKhmer, pick } = useLocale();

const modalRef = ref<HTMLDivElement | null>(null);
const closeButtonRef = ref<HTMLButtonElement | null>(null);
let lastFocusedElement: HTMLElement | null = null;
let activeTl: gsap.core.Timeline | null = null;
let cachedOriginRect: OriginRect | null = null;

const getOriginRect = (): OriginRect | null => {
  if (props.project?.id) {
    const el = document.getElementById(`project-card-${props.project.id}`);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        return { top: rect.top, left: rect.left, width: rect.width, height: rect.height };
      }
    }
  }
  if (props.originRect && props.originRect.width > 0 && props.originRect.height > 0) {
    return props.originRect;
  }
  return null;
};

const onEnter = (el: Element, done: () => void): void => {
  if (isReducedMotion.value) {
    done();
    return;
  }

  if (activeTl) {
    activeTl.kill();
    activeTl = null;
  }

  const backdrop = el as HTMLElement;
  const card = backdrop.querySelector<HTMLElement>('.modal-card');
  const closeBtn = backdrop.querySelector<HTMLElement>('.modal-close-btn');
  const header = backdrop.querySelector<HTMLElement>('.modal-header-content');
  const sections = backdrop.querySelectorAll<HTMLElement>('.modal-section-item');
  const footer = backdrop.querySelector<HTMLElement>('.modal-footer-content');

  if (!card) {
    done();
    return;
  }

  const origin = getOriginRect();
  if (origin) cachedOriginRect = origin;
  const targetRect = card.getBoundingClientRect();
  const hasOrigin = Boolean(
    origin && origin.width > 0 && origin.height > 0 && targetRect.width > 0 && targetRect.height > 0,
  );

  let deltaX = 0;
  let deltaY = 36;
  const startScale = 0.4;

  if (hasOrigin && origin) {
    const originCenterX = origin.left + origin.width / 2;
    const originCenterY = origin.top + origin.height / 2;
    const curX = Number(gsap.getProperty(card, 'x')) || 0;
    const curY = Number(gsap.getProperty(card, 'y')) || 0;
    const targetCenterX = targetRect.left + targetRect.width / 2 - curX;
    const targetCenterY = targetRect.top + targetRect.height / 2 - curY;

    deltaX = originCenterX - targetCenterX;
    deltaY = originCenterY - targetCenterY;
  }

  gsap.set(card, {
    x: deltaX,
    y: deltaY,
    scale: startScale,
    opacity: 0.4,
    transformOrigin: 'center center',
    willChange: 'transform, opacity',
  });
  gsap.set(backdrop, { opacity: 0 });
  if (header) gsap.set(header, { opacity: 0, y: 10 });
  if (closeBtn) gsap.set(closeBtn, { opacity: 0, scale: 0.85 });
  if (sections) gsap.set(sections, { opacity: 0, y: 10 });
  if (footer) gsap.set(footer, { opacity: 0, y: 8 });

  const tl = gsap.timeline({
    onComplete: () => {
      activeTl = null;
      gsap.set(card, { clearProps: 'all' });
      if (header) gsap.set(header, { clearProps: 'all' });
      if (closeBtn) gsap.set(closeBtn, { clearProps: 'all' });
      if (sections) gsap.set(sections, { clearProps: 'all' });
      if (footer) gsap.set(footer, { clearProps: 'all' });
      done();
    },
  });
  activeTl = tl;

  tl.to(backdrop, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 0);
  tl.to(card, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'expo.out' }, 0);
  if (header) tl.to(header, { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out' }, 0.16);
  if (closeBtn) tl.to(closeBtn, { opacity: 1, scale: 1, duration: 0.28, ease: 'power3.out' }, 0.18);
  if (sections.length) {
    tl.to(sections, { opacity: 1, y: 0, duration: 0.32, stagger: 0.04, ease: 'power3.out' }, 0.2);
  }
  if (footer) tl.to(footer, { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out' }, 0.26);
};

const onLeave = (el: Element, done: () => void): void => {
  if (isReducedMotion.value) {
    done();
    return;
  }

  if (activeTl) {
    activeTl.kill();
    activeTl = null;
  }

  const backdrop = el as HTMLElement;
  const card = backdrop.querySelector<HTMLElement>('.modal-card');
  if (!card) {
    done();
    return;
  }

  const origin = getOriginRect() || cachedOriginRect;
  const targetRect = card.getBoundingClientRect();
  let deltaX = 0;
  let deltaY = 24;

  if (origin && origin.width > 0 && targetRect.width > 0) {
    const originCenterX = origin.left + origin.width / 2;
    const originCenterY = origin.top + origin.height / 2;
    const targetCenterX = targetRect.left + targetRect.width / 2;
    const targetCenterY = targetRect.top + targetRect.height / 2;
    deltaX = originCenterX - targetCenterX;
    deltaY = originCenterY - targetCenterY;
  }

  const tl = gsap.timeline({
    onComplete: () => {
      activeTl = null;
      done();
    },
  });
  activeTl = tl;

  tl.to(card, { x: deltaX, y: deltaY, scale: 0.4, opacity: 0, duration: 0.36, ease: 'power3.inOut' }, 0);
  tl.to(backdrop, { opacity: 0, duration: 0.3, ease: 'power2.inOut' }, 0.05);
};

const handleClose = (): void => {
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  emit('close');
};

const handleKeyDown = (e: KeyboardEvent): void => {
  if (!props.isOpen) return;

  if (e.key === 'Escape') {
    e.preventDefault();
    handleClose();
    return;
  }

  if (e.key === 'Tab' && modalRef.value) {
    const focusableEls = modalRef.value.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (focusableEls.length === 0) return;

    const firstEl = focusableEls[0];
    const lastEl = focusableEls[focusableEls.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      }
    } else if (document.activeElement === lastEl) {
      e.preventDefault();
      firstEl.focus();
    }
  }
};

watch(
  () => props.isOpen,
  async (open) => {
    registerModal('project-modal', open);
    if (typeof document === 'undefined') return;
    if (open) {
      lastFocusedElement = document.activeElement as HTMLElement | null;
      await nextTick();
      closeButtonRef.value?.focus({ preventScroll: true });
    } else if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus({ preventScroll: true });
      lastFocusedElement = null;
    }
  },
  { immediate: true },
);

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeyDown);
  }
});

onUnmounted(() => {
  if (activeTl) {
    activeTl.kill();
    activeTl = null;
  }
  registerModal('project-modal', false);
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeyDown);
  }
});
</script>

<template>
  <Teleport to="body">
    <Transition appear :css="false" @enter="onEnter" @leave="onLeave">
      <div
        v-if="props.isOpen && props.project"
        class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-900/50 backdrop-blur-xs overflow-hidden"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`project-modal-title-${props.project.id}`"
        @click.self="handleClose"
      >
        <div
          ref="modalRef"
          data-lenis-prevent
          class="relative w-full max-w-2xl max-h-[92dvh] sm:max-h-[90vh] bg-white border border-slate-200 rounded-t-3xl sm:rounded-2xl shadow-xl flex flex-col overflow-hidden text-left modal-card"
        >
          <button
            ref="closeButtonRef"
            type="button"
            class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors modal-close-btn"
            :aria-label="isKhmer ? 'បិទផ្ទាំង' : 'Close dialog'"
            @click="handleClose"
          >
            <X class="w-5 h-5" />
          </button>

          <div class="px-6 py-5 border-b border-slate-200 bg-white pr-16 modal-header-content">
            <span class="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
              {{ pick(props.project.category) }}
            </span>
            <h2
              :id="`project-modal-title-${props.project.id}`"
              class="text-xl sm:text-2xl font-bold font-heading text-slate-900 leading-snug"
            >
              {{ pick(props.project.title) }}
            </h2>
            <p v-if="props.project.tagline" class="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
              {{ pick(props.project.tagline) }}
            </p>
          </div>

          <div data-lenis-prevent class="flex-1 overflow-y-auto px-6 py-5 space-y-5 overscroll-contain">
            <section v-if="props.project.challenge" class="space-y-2 modal-section-item">
              <div class="flex items-center gap-2 text-xs font-bold text-slate-900">
                <span class="font-mono text-primary">01</span>
                <span class="text-slate-300" aria-hidden="true">/</span>
                <span>{{ isKhmer ? 'បញ្ហាប្រឈមផ្នែកបច្ចេកទេស' : 'Technical Challenge' }}</span>
              </div>
              <p class="text-sm text-slate-700 leading-relaxed pl-4 border-l-2 border-primary/30">
                {{ pick(props.project.challenge) }}
              </p>
            </section>

            <section v-if="props.project.solution" class="space-y-2 modal-section-item">
              <div class="flex items-center gap-2 text-xs font-bold text-slate-900">
                <span class="font-mono text-primary">02</span>
                <span class="text-slate-300" aria-hidden="true">/</span>
                <span>{{ isKhmer ? 'ដំណោះស្រាយវិស្វកម្ម' : 'Engineering Solution' }}</span>
              </div>
              <p class="text-sm text-slate-700 leading-relaxed pl-4 border-l-2 border-primary/30">
                {{ pick(props.project.solution) }}
              </p>
            </section>

            <section v-if="props.project.metrics?.length" class="space-y-2 modal-section-item">
              <div class="flex items-center gap-2 text-xs font-bold text-slate-900">
                <span class="font-mono text-primary">03</span>
                <span class="text-slate-300" aria-hidden="true">/</span>
                <span>{{ isKhmer ? 'លទ្ធផល និងសមត្ថភាពប្រព័ន្ធ' : 'Key Metrics' }}</span>
              </div>
              <dl class="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div v-for="(metric, mIdx) in props.project.metrics" :key="mIdx" class="text-center">
                  <dt class="text-xs text-slate-500 font-medium">{{ pick(metric.label) }}</dt>
                  <dd class="text-sm font-bold text-slate-900 mt-1">{{ pick(metric.value) }}</dd>
                </div>
              </dl>
            </section>

            <section v-if="props.project.tags?.length" class="flex flex-wrap items-center gap-2 pt-1 modal-section-item">
              <span class="text-xs font-semibold text-slate-500">
                {{ isKhmer ? 'បច្ចេកវិទ្យា៖' : 'Stack:' }}
              </span>
              <span
                v-for="tag in props.project.tags"
                :key="tag"
                class="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium text-xs"
              >
                {{ tag }}
              </span>
            </section>
          </div>

          <div
            v-if="props.project.demoUrl || props.project.githubUrl"
            class="px-5 sm:px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3 shrink-0 modal-footer-content"
          >
            <a
              v-if="props.project.githubUrl"
              :href="props.project.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-studio-outline w-full sm:w-auto justify-center text-xs"
            >
              <Github class="w-4 h-4 text-slate-500" />
              <span>{{ isKhmer ? 'ប្រភពកូដ' : 'Source Code' }}</span>
            </a>

            <a
              v-if="props.project.demoUrl"
              :href="props.project.demoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-studio-ink w-full sm:w-auto justify-center text-xs"
            >
              <span>{{ isKhmer ? 'បើកមើលប្រព័ន្ធផ្ទាល់' : 'Open Live App' }}</span>
              <ArrowUpRight class="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
