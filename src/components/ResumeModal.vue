<script setup lang="ts">
import { watch, onMounted, onUnmounted } from 'vue';
import { HERO_CONTENT } from '@/data/portfolioData';
import { useModalState } from '@/composables/useModalState';
import { useMotionSystem } from '@/composables/useMotionSystem';
import { useLocale } from '@/composables/useLocale';
import { X, Download, Eye, FileCheck, CheckCircle2 } from 'lucide-vue-next';

interface Props {
  isOpen: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const { registerModal } = useModalState();
const { animateModalEnter, animateModalLeave } = useMotionSystem();
const { isKhmer, pick } = useLocale();

// Taken from the CV in public/cv
const CV_FILE = '/cv/Try_Sereyvichea_CV.pdf';

const competencies = [
  { km: 'ធ្វើគេហទំព័រពីគំនិត រហូតដល់ប្រើបាន', en: 'Complete websites from idea to working page' },
  { km: 'រចនាផ្នែកខាងមុខ (Vue.js, HTML)', en: 'Front-end with Vue.js and HTML' },
  { km: 'ធ្វើផ្នែកខាងក្នុង (Express.js)', en: 'Back-end with Express.js' },
  { km: 'សរសេរកូដ Lua និង C++', en: 'Lua and C++' },
  { km: 'ឆាប់ចេះរបស់ថ្មី', en: 'Fast learner' },
] as const;

const onEnter = (el: Element, done: () => void): void => {
  const backdrop = el as HTMLElement;
  const card = backdrop.querySelector<HTMLElement>('.modal-card');
  const header = backdrop.querySelector<HTMLElement>('.modal-header-content');
  const sections = backdrop.querySelectorAll<HTMLElement>('.modal-section-item');
  const footer = backdrop.querySelector<HTMLElement>('.modal-footer-content');
  animateModalEnter({ backdrop, card, header, sections, footer }, done);
};

const onLeave = (el: Element, done: () => void): void => {
  const backdrop = el as HTMLElement;
  const card = backdrop.querySelector<HTMLElement>('.modal-card');
  animateModalLeave({ backdrop, card }, done);
};

const handleClose = (): void => {
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  emit('close');
};

const handleKeyDown = (e: KeyboardEvent): void => {
  if (e.key === 'Escape' && props.isOpen) {
    handleClose();
  }
};

watch(
  () => props.isOpen,
  (open) => {
    registerModal('resume-modal', open);
  },
  { immediate: true },
);

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeyDown);
  }
});

onUnmounted(() => {
  registerModal('resume-modal', false);
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeyDown);
  }
});
</script>

<template>
  <Teleport to="body">
    <Transition :css="false" @enter="onEnter" @leave="onLeave">
      <div
        v-if="props.isOpen"
        data-lenis-prevent
        class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto bg-slate-900/50 backdrop-blur-xs"
        @click.self="handleClose"
      >
        <div
          data-lenis-prevent
          class="relative w-full max-w-xl max-h-[92dvh] sm:max-h-[90vh] bg-white border border-slate-200 rounded-t-3xl sm:rounded-2xl shadow-xl flex flex-col overflow-hidden text-left modal-card"
        >
          <div class="p-6 pb-4 border-b border-slate-200 flex items-start justify-between shrink-0 modal-header-content">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <FileCheck class="w-5 h-5" />
              </div>
              <div>
                <h3 class="text-xl font-bold text-slate-900 font-heading leading-snug">
                  {{ isKhmer ? 'ប្រវត្តិរូបសង្ខេប (CV)' : 'Curriculum Vitae' }}
                </h3>
                <p class="text-xs text-slate-500">
                  {{ isKhmer ? HERO_CONTENT.khmerName : HERO_CONTENT.name }} — {{ pick(HERO_CONTENT.roleTitle) }}
                </p>
              </div>
            </div>

            <button
              type="button"
              class="w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
              :aria-label="isKhmer ? 'បិទផ្ទាំង' : 'Close'"
              @click="handleClose"
            >
              <X class="w-5 h-5" />
            </button>
          </div>

          <div data-lenis-prevent class="flex-1 overflow-y-auto p-6 space-y-6 overscroll-contain">
            <div class="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200 modal-section-item">
              <h4 class="text-xs font-bold text-slate-900">
                {{ isKhmer ? 'អំពីខ្ញុំដោយសង្ខេប' : 'Professional Summary' }}
              </h4>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {{
                  isKhmer
                    ? 'ខ្ញុំជានិស្សិតឆ្នាំទី២ ផ្នែកវិស្វកម្មព័ត៌មានវិទ្យា នៅសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ។ ខ្ញុំចូលចិត្តធ្វើគេហទំព័រ ឆាប់ចេះរបស់ថ្មី ហើយចង់អភិវឌ្ឍខ្លួនតាមរយៈការងារជាក់ស្តែង និងការងារជាក្រុម។'
                    : 'IT Engineering student (Year 2) at the Royal University of Phnom Penh. I enjoy building websites, learn new tools quickly, and want to grow through real projects and teamwork.'
                }}
              </p>
            </div>

            <div class="space-y-3 modal-section-item">
              <h4 class="text-xs font-bold text-slate-500">
                {{ isKhmer ? 'ជំនាញសំខាន់ៗ' : 'Core Technical Competencies' }}
              </h4>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-800">
                <div v-for="(comp, idx) in competencies" :key="idx" class="flex items-center gap-2">
                  <CheckCircle2 class="w-4 h-4 text-primary shrink-0" />
                  <span>{{ pick(comp) }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="p-5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-end gap-3 shrink-0 modal-footer-content">
            <a
              :href="CV_FILE"
              target="_blank"
              rel="noopener"
              class="w-full sm:w-auto btn-studio-outline text-xs"
            >
              <Eye class="w-4 h-4 text-slate-500" />
              <span>{{ isKhmer ? 'មើល CV ពេញ' : 'View full CV' }}</span>
            </a>

            <a
              :href="CV_FILE"
              download="Try_Sereyvichea_CV.pdf"
              class="w-full sm:w-auto btn-studio-ink text-xs justify-center"
            >
              <Download class="w-4 h-4" />
              <span>{{ isKhmer ? 'ទាញយក CV' : 'Download CV' }}</span>
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
