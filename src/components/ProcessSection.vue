<script setup lang="ts">
import { ref } from 'vue';
import { PROCESS_STEPS } from '@/data/portfolioData';
import { useGsapScrollTrigger } from '@/composables/useGsapScrollTrigger';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useLocale } from '@/composables/useLocale';
import { Search, Compass, PenTool, Code2, Rocket } from 'lucide-vue-next';

const sectionRef = ref<HTMLElement | null>(null);
const { isReducedMotion } = useReducedMotion();
const { isKhmer, pick } = useLocale();

const stepIcons = [Search, Compass, PenTool, Code2, Rocket] as const;

useGsapScrollTrigger(sectionRef, ({ tl, container }) => {
  if (isReducedMotion.value) {
    const all = container.querySelectorAll('.process-header, .process-step');
    all.forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    return;
  }

  const header = container.querySelector('.process-header');
  const steps = container.querySelectorAll('.process-step');

  if (header) {
    tl.fromTo(
      header,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform,willChange' },
    );
  }

  if (steps.length > 0) {
    tl.fromTo(
      steps,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,willChange',
      },
      '-=0.3',
    );
  }
});
</script>

<template>
  <section id="process" ref="sectionRef" class="py-12 sm:py-20 lg:py-24 relative z-10 scroll-mt-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
      <!-- Section Header -->
      <div class="process-header max-w-2xl space-y-2.5">
        <p
          class="text-xs sm:text-sm font-semibold text-primary"
          :class="isKhmer ? '' : 'uppercase tracking-wider'"
        >
          {{ isKhmer ? 'លំហូរការងារ' : 'HOW I WORK' }}
        </p>
        <h2
          class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-heading"
          :class="isKhmer ? 'leading-snug' : 'leading-tight'"
        >
          {{ isKhmer ? 'ជំហានការងារទាំង ៥ ដំណាក់កាល' : 'Development Process' }}
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          {{
            isKhmer
              ? 'ដំណើរការការងារច្បាស់លាស់ពីដំណាក់កាលស្តាប់តម្រូវការ រហូតដល់ការធ្វើតេស្ត និងដាក់ប្រព័ន្ធឱ្យដំណើរការជាក់ស្តែង។'
              : 'Five structured stages designed to keep requirements clear, code clean, and launches predictable.'
          }}
        </p>
      </div>

      <!-- 5-Step Process Grid (Responsive sizing so Khmer words align cleanly without cramped wrapping) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 items-stretch">
        <div
          v-for="(step, idx) in PROCESS_STEPS"
          :key="step.number"
          class="process-step studio-card p-5 flex flex-col justify-between space-y-4"
        >
          <div class="space-y-3.5">
            <!-- Top Row: Icon Badge + Step Index -->
            <div class="flex items-center justify-between">
              <div
                class="w-10 h-10 rounded-xl bg-primary/10 text-primary border border-primary/15 flex items-center justify-center shrink-0"
              >
                <component :is="stepIcons[idx] || Code2" class="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <span class="font-mono text-sm font-bold text-slate-300 select-none">
                {{ step.number }}
              </span>
            </div>

            <div>
              <h3 class="text-base font-bold text-slate-900 font-heading leading-snug">
                {{ pick(step.title) }}
              </h3>
              <p class="text-xs font-medium text-primary mt-0.5">
                {{ pick(step.summary) }}
              </p>
            </div>

            <p class="text-xs text-slate-600 leading-relaxed">
              {{ pick(step.description) }}
            </p>
          </div>

          <div class="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
            <span
              v-for="(deliv, dIdx) in step.deliverables"
              :key="dIdx"
              class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-600"
            >
              {{ pick(deliv) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
