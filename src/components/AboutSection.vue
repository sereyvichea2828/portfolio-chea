<script setup lang="ts">
import { ref } from 'vue';
import { ABOUT_CONTENT } from '@/data/portfolioData';
import { useGsapScrollTrigger } from '@/composables/useGsapScrollTrigger';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useCertificateModal } from '@/composables/useCertificateModal';
import { useLocale } from '@/composables/useLocale';
import { ArrowUpRight, Code2, Server, Database, Cloud } from 'lucide-vue-next';

const sectionRef = ref<HTMLElement | null>(null);
const { isReducedMotion } = useReducedMotion();
const { openCertificate } = useCertificateModal();
const { isKhmer, pick } = useLocale();

useGsapScrollTrigger(sectionRef, ({ tl, container }) => {
  if (isReducedMotion.value) {
    const all = container.querySelectorAll('.about-header, .about-story, .about-capability');
    all.forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    return;
  }

  const header = container.querySelector('.about-header');
  const story = container.querySelector('.about-story');
  const cards = container.querySelectorAll('.about-capability');

  if (header) {
    tl.fromTo(
      header,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform,willChange' },
    );
  }
  if (story) {
    tl.fromTo(
      story,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform,willChange' },
      '-=0.35',
    );
  }
  if (cards.length > 0) {
    tl.fromTo(
      cards,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,willChange',
      },
      '-=0.3',
    );
  }
});

const getCapabilityIcon = (id: string) => {
  switch (id) {
    case 'frontend-dev':
      return Code2;
    case 'backend-systems':
      return Server;
    case 'data-management':
      return Database;
    default:
      return Cloud;
  }
};

const handleOpenCertificate = (): void => {
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  openCertificate();
};
</script>

<template>
  <section id="about" ref="sectionRef" class="py-12 sm:py-20 lg:py-24 relative z-10 scroll-mt-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
      <!-- Top Split Composition (Directly inspired by Image 3's About Me section) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Left Column: Section Tag + Headline + 3 Stat Counters -->
        <div class="about-header lg:col-span-5 space-y-6">
          <div class="space-y-2.5">
            <p
              class="text-xs sm:text-sm font-semibold text-primary"
              :class="isKhmer ? '' : 'uppercase tracking-wider'"
            >
              {{ pick(ABOUT_CONTENT.sectionTag) }}
            </p>
            <h2
              class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-heading"
              :class="isKhmer ? 'leading-snug' : 'leading-tight'"
            >
              {{ pick(ABOUT_CONTENT.headline) }}
            </h2>
          </div>

          <!-- 3-Column Clean Stat Bar (Evenly centered & responsive) -->
          <div
            class="grid grid-cols-1 sm:grid-cols-3 bg-white border border-slate-200 rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200 shadow-2xs overflow-hidden"
          >
            <div
              v-for="(stat, sIdx) in ABOUT_CONTENT.stats"
              :key="sIdx"
              class="p-4 sm:p-5 flex flex-col items-center justify-center text-center space-y-1.5"
            >
              <span class="text-xl sm:text-2xl font-extrabold text-primary font-heading leading-none">
                {{ pick(stat.value) }}
              </span>
              <span class="text-xs text-slate-600 leading-relaxed">
                {{ pick(stat.label) }}
              </span>
            </div>
          </div>
        </div>

        <!-- Right Column: Clear Bio + Credential Action -->
        <div class="about-story lg:col-span-7 space-y-4">
          <p class="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
            {{ pick(ABOUT_CONTENT.leadBio) }}
          </p>

          <div class="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p v-for="(paragraph, pIndex) in ABOUT_CONTENT.storyParagraphs" :key="pIndex">
              {{ pick(paragraph) }}
            </p>
          </div>

          <div
            class="pt-4 mt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <p class="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-lg">
              {{ pick(ABOUT_CONTENT.credentialNote) }}
            </p>
            <button
              type="button"
              class="btn-studio-outline w-full sm:w-auto justify-center shrink-0 self-start sm:self-center text-xs"
              @click="handleOpenCertificate"
            >
              <span>{{ isKhmer ? 'មើលវិញ្ញាបនបត្រ' : 'View Certificate' }}</span>
              <ArrowUpRight class="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom 4-Card Capability Strip (Horizontal header on mobile to reduce vertical scroll) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div
          v-for="cap in ABOUT_CONTENT.capabilities"
          :key="cap.id"
          class="about-capability studio-card p-5 sm:p-6 flex flex-col justify-between"
        >
          <div class="space-y-3">
            <div class="flex items-center gap-3 sm:block sm:space-y-3.5">
              <div
                class="w-10 h-10 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0"
              >
                <component :is="getCapabilityIcon(cap.id)" class="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 class="text-base font-bold text-slate-900 font-heading leading-snug">
                {{ pick(cap.title) }}
              </h3>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {{ pick(cap.description) }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
