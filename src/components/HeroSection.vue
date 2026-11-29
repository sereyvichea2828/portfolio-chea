<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';
import { HERO_CONTENT, CONTACT_INFO } from '@/data/portfolioData';
import { useMotionSystem } from '@/composables/useMotionSystem';
import { useLocale } from '@/composables/useLocale';
import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-vue-next';

const emit = defineEmits<{
  (e: 'navigate', sectionId: string): void;
  (e: 'open-resume'): void;
}>();

const { registerMagnetic, tokens } = useMotionSystem();
const { isKhmer, pick } = useLocale();

const sectionRef = ref<HTMLElement | null>(null);
const primaryBtnRef = ref<HTMLButtonElement | null>(null);
const portraitCardRef = ref<HTMLDivElement | null>(null);

let mm: gsap.MatchMedia | null = null;

onMounted(() => {
  if (typeof window !== 'undefined' && sectionRef.value) {
    registerMagnetic(primaryBtnRef, { strength: 0.18 });

    const sectionEl = sectionRef.value;
    mm = gsap.matchMedia();

    mm.add(
      {
        isDesktopPointer: '(hover: hover) and (pointer: fine)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktopPointer, reduceMotion } = context.conditions ?? {};

        if (reduceMotion) {
          gsap.set(
            [
              '.hero-eyebrow',
              '.hero-headline-line',
              '.hero-identity',
              '.hero-description',
              '.hero-action-item',
              '.hero-portrait',
            ],
            { autoAlpha: 1, y: 0, clearProps: 'transform,willChange' },
          );
          return;
        }

        const tl = gsap.timeline({ defaults: { ease: tokens.ease.editorial } });

        tl.fromTo(
          '.hero-eyebrow',
          { y: 12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.45, delay: 0.05, clearProps: 'transform,willChange' },
        );

        tl.fromTo(
          '.hero-headline-line',
          { y: 18, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.6,
            stagger: 0.07,
            clearProps: 'transform,willChange',
          },
          '-=0.3',
        );

        tl.fromTo(
          '.hero-identity',
          { y: 10, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.45, clearProps: 'transform,willChange' },
          '-=0.3',
        );

        tl.fromTo(
          '.hero-description',
          { y: 10, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, clearProps: 'transform,willChange' },
          '-=0.3',
        );

        tl.fromTo(
          '.hero-action-item',
          { y: 10, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.45,
            stagger: 0.05,
            clearProps: 'transform,willChange',
          },
          '-=0.25',
        );

        tl.fromTo(
          '.hero-portrait',
          { autoAlpha: 0, y: 16, scale: 0.98 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            clearProps: 'transform,willChange',
          },
          0.14,
        );

        if (portraitCardRef.value && isDesktopPointer) {
          const pX = gsap.quickTo(portraitCardRef.value, 'x', {
            duration: 0.55,
            ease: 'power3.out',
          });
          const pY = gsap.quickTo(portraitCardRef.value, 'y', {
            duration: 0.55,
            ease: 'power3.out',
          });
          const mapOffset = gsap.utils.pipe(
            gsap.utils.clamp(0, 1),
            gsap.utils.mapRange(0, 1, -4, 4),
          );

          const handlePointerMove = (e: MouseEvent): void => {
            const rect = sectionEl.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            pX(mapOffset((e.clientX - rect.left) / rect.width));
            pY(mapOffset((e.clientY - rect.top) / rect.height));
          };

          const handlePointerLeave = (): void => {
            pX(0);
            pY(0);
          };

          sectionEl.addEventListener('mousemove', handlePointerMove, { passive: true });
          sectionEl.addEventListener('mouseleave', handlePointerLeave);

          return () => {
            sectionEl.removeEventListener('mousemove', handlePointerMove);
            sectionEl.removeEventListener('mouseleave', handlePointerLeave);
          };
        }
      },
      sectionEl,
    );
  }
});

onUnmounted(() => {
  if (mm) {
    mm.revert();
    mm = null;
  }
});

const handlePrimaryClick = (): void => {
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  emit('navigate', '#projects');
};

const handleSecondaryClick = (): void => {
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  emit('open-resume');
};
</script>

<template>
  <section
    id="home"
    ref="sectionRef"
    class="relative pt-20 pb-12 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 text-slate-900"
  >
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-center">
        <!-- Left Column: Crisp Editorial Intro -->
        <div class="order-2 md:order-1 md:col-span-7 flex flex-col space-y-4 sm:space-y-5">
          <!-- Pill Eyebrow (Zero dots, clean Lucide icon) -->
          <div class="hero-eyebrow flex items-center">
            <span
              class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-primary shadow-2xs"
            >
              <Terminal class="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>{{ pick(HERO_CONTENT.eyebrow) }}</span>
            </span>
          </div>

          <!-- Bold Editorial Headline (Fits cleanly on 320px-480px phones) -->
          <h1
            class="hero-headline text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 font-heading max-w-2xl leading-normal"
          >
            <span
              v-for="(line, idx) in pick(HERO_CONTENT.headlineLines)"
              :key="idx"
              class="hero-headline-line block"
            >
              {{ line }}
            </span>
          </h1>

          <!-- Name + Role + Location Baseline -->
          <div class="hero-identity flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm sm:text-base">
            <span class="font-bold text-slate-900 font-heading">
              {{ isKhmer ? HERO_CONTENT.khmerName : HERO_CONTENT.name }}
            </span>
            <span class="text-slate-300 select-none" aria-hidden="true">|</span>
            <span class="font-medium text-primary">
              {{ pick(HERO_CONTENT.roleTitle) }}
            </span>
            <span class="text-slate-300 select-none hidden sm:inline" aria-hidden="true">|</span>
            <span class="inline-flex items-center gap-1 text-xs sm:text-sm text-slate-500">
              <MapPin class="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              <span>{{ pick(HERO_CONTENT.locationTag) }}</span>
            </span>
          </div>

          <!-- Supporting Narrative -->
          <p class="hero-description text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
            {{ pick(HERO_CONTENT.supportingStatement) }}
          </p>

          <!-- Action Buttons & Social Icons (Full-width stacked on phone, inline on tablet+) -->
          <div class="hero-actions flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1 sm:pt-2">
            <div class="grid grid-cols-1 sm:flex sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
              <button
                ref="primaryBtnRef"
                type="button"
                class="hero-action-item btn-studio-ink w-full sm:w-auto justify-center"
                @click="handlePrimaryClick"
              >
                <span>{{ pick(HERO_CONTENT.primaryCta) }}</span>
                <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                class="hero-action-item btn-studio-outline w-full sm:w-auto justify-center"
                @click="handleSecondaryClick"
              >
                <FileText class="w-4 h-4 text-primary" aria-hidden="true" />
                <span>{{ pick(HERO_CONTENT.secondaryCta) }}</span>
              </button>
            </div>

            <div class="hero-action-item flex items-center gap-2.5 sm:ml-1 pt-0.5 sm:pt-0">
              <a
                href="https://github.com/sereyvichea2828"
                target="_blank"
                rel="noopener noreferrer"
                class="w-11 h-11 rounded-full bg-white border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors shadow-2xs"
                aria-label="GitHub Profile"
              >
                <Github class="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/try-sereyvichea-8a890a436/"
                target="_blank"
                rel="noopener noreferrer"
                class="w-11 h-11 rounded-full bg-white border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors shadow-2xs"
                aria-label="LinkedIn Profile"
              >
                <Linkedin class="w-4 h-4" />
              </a>
              <a
                :href="'mailto:' + CONTACT_INFO.email"
                class="w-11 h-11 rounded-full bg-white border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors shadow-2xs"
                aria-label="Direct Email"
              >
                <Mail class="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <!-- Right Column: Studio Portrait (Compact on phone so headline fits on first screen) -->
        <div class="hero-portrait order-1 md:order-2 md:col-span-5 flex justify-center md:justify-end">
          <div
            ref="portraitCardRef"
            class="relative w-full max-w-56 sm:max-w-72 md:max-w-sm p-2 sm:p-2.5 bg-white rounded-3xl border border-slate-200 shadow-md"
          >
            <!-- Top-right architectural L-corner bracket -->
            <span
              class="pointer-events-none absolute -top-1.5 -right-1.5 w-8 h-8 border-t-3 border-r-3 border-primary rounded-tr-2xl"
              aria-hidden="true"
            />
            <!-- Bottom-left architectural L-corner bracket -->
            <span
              class="pointer-events-none absolute -bottom-1.5 -left-1.5 w-8 h-8 border-b-3 border-l-3 border-slate-900 rounded-bl-2xl"
              aria-hidden="true"
            />

            <div
              class="relative rounded-2xl overflow-hidden bg-slate-100 select-none"
              style="aspect-ratio: 780 / 1024"
            >
              <img
                :src="HERO_CONTENT.portraitImage"
                :alt="pick(HERO_CONTENT.portraitAlt)"
                class="w-full h-full object-cover block"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
