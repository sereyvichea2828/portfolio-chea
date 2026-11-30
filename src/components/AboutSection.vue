<script setup lang="ts">
import { computed, ref, nextTick } from 'vue';
import { QA_CONTENT, HERO_CONTENT } from '@/data/portfolioData';
import { useGsapScrollTrigger } from '@/composables/useGsapScrollTrigger';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useCertificateModal } from '@/composables/useCertificateModal';
import { useLocale } from '@/composables/useLocale';
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  ChevronRight,
  Code2,
  FolderOpen,
  Layers,
  Mail,
  RotateCcw,
  Smartphone,
} from 'lucide-vue-next';

type QaItem = (typeof QA_CONTENT.items)[number];

interface ChatMessage {
  id: number;
  from: 'visitor' | 'owner';
  text: string;
  hasCertificate?: boolean;
}

const questionIcons = {
  services: Layers,
  stack: Code2,
  projects: FolderOpen,
  devices: Smartphone,
  certificate: Award,
  contact: Mail,
} as const;

const sectionRef = ref<HTMLElement | null>(null);
const logRef = ref<HTMLDivElement | null>(null);
const { isReducedMotion } = useReducedMotion();
const { openCertificate } = useCertificateModal();
const { isKhmer, pick } = useLocale();

let messageId = 0;
const createGreeting = (): ChatMessage => ({
  id: messageId++,
  from: 'owner',
  text: pick(QA_CONTENT.greeting),
});

const draft = ref<string>('');
const activeId = ref<string>('');
const messages = ref<ChatMessage[]>([createGreeting()]);
const hasAsked = computed<boolean>(() => messages.value.length > 1);
const ownerName = computed<string>(() =>
  isKhmer.value ? HERO_CONTENT.khmerName : HERO_CONTENT.name,
);

// Khmer has no spaces between words, so compare text with spaces and punctuation removed
const normalize = (text: string): string => text.toLowerCase().replace(/[\s​?!.។៕]/g, '');

// Static matching: an exact question wins, otherwise the item with the most matching keyword text
const findAnswer = (question: string): QaItem | undefined => {
  const typed = normalize(question);
  let best: QaItem | undefined;
  let bestScore = 0;

  for (const item of QA_CONTENT.items) {
    if (normalize(item.question.km) === typed || normalize(item.question.en) === typed) {
      return item;
    }
    const score = item.keywords
      .map(normalize)
      .filter((keyword) => typed.includes(keyword))
      .reduce((total, keyword) => total + keyword.length, 0);
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  }
  return best;
};

const scrollLogToEnd = async (): Promise<void> => {
  await nextTick();
  logRef.value?.scrollTo({
    top: logRef.value.scrollHeight,
    behavior: isReducedMotion.value ? 'auto' : 'smooth',
  });
};

const ask = (question: string): void => {
  const text = question.trim();
  if (!text) return;

  const match = findAnswer(text);
  activeId.value = match?.id ?? '';
  messages.value.push(
    { id: messageId++, from: 'visitor', text },
    {
      id: messageId++,
      from: 'owner',
      text: pick(match ? match.answer : QA_CONTENT.fallback),
      hasCertificate: match?.hasCertificate,
    },
  );
  scrollLogToEnd();
};

const handleSubmit = (): void => {
  ask(draft.value);
  draft.value = '';
};

const resetChat = (): void => {
  activeId.value = '';
  draft.value = '';
  messages.value = [createGreeting()];
};

useGsapScrollTrigger(sectionRef, ({ tl, container }) => {
  if (isReducedMotion.value) {
    const all = container.querySelectorAll('.qa-header, .qa-panel');
    all.forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    return;
  }

  tl.fromTo(
    container.querySelectorAll('.qa-header, .qa-panel'),
    { y: 14, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,willChange',
    },
  );
});

const handleOpenCertificate = (): void => {
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  openCertificate();
};
</script>

<template>
  <section id="about" ref="sectionRef" class="py-12 sm:py-20 lg:py-24 relative z-10 scroll-mt-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
      <div class="qa-header max-w-2xl space-y-2.5">
        <p class="text-xs sm:text-sm font-semibold text-primary">
          {{ pick(QA_CONTENT.sectionTag) }}
        </p>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-heading">
          {{ pick(QA_CONTENT.headline) }}
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          {{ pick(QA_CONTENT.hint) }}
        </p>
      </div>

      <!-- Static Q&A: every answer comes from QA_CONTENT -->
      <div
        class="qa-panel grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-28px_rgba(0,29,57,0.35)]"
      >
        <!-- Question list (desktop) on a light background with soft curves -->
        <aside class="relative hidden lg:flex lg:col-span-5 flex-col overflow-hidden bg-accent-subtle p-6">
          <svg
            class="pointer-events-none absolute inset-0 w-full h-full"
            viewBox="0 0 400 600"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 380 C 110 300, 250 470, 400 350 V600 H0 Z" fill="#BDD8E9" opacity="0.6" />
            <path d="M0 495 C 140 420, 260 590, 400 480 V600 H0 Z" fill="#7BBDE8" opacity="0.32" />
          </svg>

          <p class="relative mb-4 text-sm font-bold text-slate-900">
            {{ pick(QA_CONTENT.listTitle) }}
          </p>
          <ul class="relative space-y-2.5" role="list">
            <li v-for="item in QA_CONTENT.items" :key="item.id">
              <button
                type="button"
                class="group flex w-full items-center gap-3 rounded-2xl p-2.5 pr-3 text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                :class="activeId === item.id ? 'bg-slate-900 text-white' : 'bg-white/85 text-slate-800 hover:bg-white'"
                :aria-pressed="activeId === item.id"
                @click="ask(pick(item.question))"
              >
                <span
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  :class="activeId === item.id ? 'bg-primary text-white' : 'bg-accent-subtle text-primary'"
                >
                  <component :is="questionIcons[item.id]" class="w-4.5 h-4.5" aria-hidden="true" />
                </span>
                <span class="flex-1 text-sm font-semibold leading-relaxed">
                  {{ pick(item.question) }}
                </span>
                <ChevronRight
                  class="w-4 h-4 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </li>
          </ul>
        </aside>

        <!-- Conversation -->
        <div class="flex min-w-0 flex-col lg:col-span-7">
          <header class="flex items-center gap-3 border-b border-slate-100 px-4 sm:px-6 py-4">
            <img
              :src="HERO_CONTENT.portraitImage"
              alt=""
              class="h-11 w-11 shrink-0 rounded-full object-cover object-top"
            />
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                {{ ownerName }}
              </p>
              <p class="truncate text-xs text-slate-500">{{ pick(QA_CONTENT.status) }}</p>
            </div>
            <button
              v-if="hasAsked"
              type="button"
              class="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              @click="resetChat"
            >
              <RotateCcw class="w-3.5 h-3.5" aria-hidden="true" />
              <span>{{ pick(QA_CONTENT.reset) }}</span>
            </button>
          </header>

          <div
            ref="logRef"
            data-lenis-prevent
            class="h-64 sm:h-96 lg:h-[27rem] overflow-y-auto overscroll-contain px-4 sm:px-6 py-5"
            role="log"
            aria-live="polite"
          >
            <TransitionGroup name="qa-message" tag="div" class="space-y-4">
              <div
                v-for="message in messages"
                :key="message.id"
                class="flex items-end gap-2.5"
                :class="message.from === 'visitor' ? 'justify-end' : 'justify-start'"
              >
                <img
                  v-if="message.from === 'owner'"
                  :src="HERO_CONTENT.portraitImage"
                  alt=""
                  class="h-8 w-8 shrink-0 rounded-full object-cover object-top"
                />
                <div
                  class="max-w-[80%] space-y-3 rounded-3xl px-4 py-3 text-sm leading-loose break-words"
                  :class="
                    message.from === 'visitor'
                      ? 'bg-primary text-white rounded-br-md'
                      : 'bg-slate-100 text-slate-800 rounded-bl-md'
                  "
                >
                  <p>{{ message.text }}</p>
                  <button
                    v-if="message.hasCertificate"
                    type="button"
                    class="btn-studio-outline w-full sm:w-auto text-xs"
                    @click="handleOpenCertificate"
                  >
                    <span>{{ isKhmer ? 'មើលវិញ្ញាបនបត្រ' : 'View Certificate' }}</span>
                    <ArrowUpRight class="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </TransitionGroup>
          </div>

          <div class="space-y-3 border-t border-slate-100 p-3 sm:px-6 sm:py-4">
            <!-- Phone & tablet: swipeable question chips -->
            <div class="flex gap-2 overflow-x-auto pb-0.5 lg:hidden">
              <button
                v-for="item in QA_CONTENT.items"
                :key="item.id"
                type="button"
                class="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-xs font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                :class="activeId === item.id ? 'bg-slate-900 text-white' : 'bg-accent-subtle text-slate-800'"
                @click="ask(pick(item.question))"
              >
                <component
                  :is="questionIcons[item.id]"
                  class="w-4 h-4"
                  :class="activeId === item.id ? 'text-[#7BBDE8]' : 'text-primary'"
                  aria-hidden="true"
                />
                {{ pick(item.question) }}
              </button>
            </div>

            <form
              class="flex items-center gap-2 rounded-full bg-slate-100 p-1.5 transition-shadow focus-within:bg-white focus-within:ring-2 focus-within:ring-primary"
              @submit.prevent="handleSubmit"
            >
              <label for="qa-input" class="sr-only">{{ pick(QA_CONTENT.placeholder) }}</label>
              <input
                id="qa-input"
                v-model="draft"
                type="text"
                maxlength="200"
                autocomplete="off"
                :placeholder="pick(QA_CONTENT.placeholder)"
                class="min-w-0 flex-1 min-h-11 bg-transparent px-4 text-base sm:text-sm text-slate-900 placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white cursor-pointer transition-colors hover:bg-primary-hover disabled:bg-slate-300 disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                :disabled="!draft.trim()"
                :aria-label="pick(QA_CONTENT.send)"
              >
                <ArrowUp class="w-5 h-5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.qa-message-enter-active {
  transition:
    opacity 260ms ease,
    transform 260ms ease;
}

.qa-message-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

@media (prefers-reduced-motion: reduce) {
  .qa-message-enter-active {
    transition: none;
  }
}
</style>
