<script setup lang="ts">
import { ref } from 'vue';
import { SERVICES, REASONS_TO_WORK } from '@/data/portfolioData';
import { useGsapScrollTrigger } from '@/composables/useGsapScrollTrigger';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useLocale } from '@/composables/useLocale';
import {
  Layout,
  Server,
  Layers,
  Database,
  Check,
  ArrowUpRight,
  ArrowRight,
  Code2,
  ShieldCheck,
  Rocket,
} from 'lucide-vue-next';

const emit = defineEmits<{
  (e: 'navigate', sectionId: string): void;
}>();

const sectionRef = ref<HTMLElement | null>(null);
const { isReducedMotion } = useReducedMotion();
const { isKhmer, pick } = useLocale();

const handleNavigate = (targetId: string): void => {
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  emit('navigate', targetId);
};

useGsapScrollTrigger(sectionRef, ({ tl, container }) => {
  if (isReducedMotion.value) {
    const all = container.querySelectorAll('.services-header, .service-item, .reason-card');
    all.forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    return;
  }

  const header = container.querySelector('.services-header');
  const items = container.querySelectorAll('.service-item');
  const reasons = container.querySelectorAll('.reason-card');

  if (header) {
    tl.fromTo(
      header,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform,willChange' },
    );
  }
  if (items.length > 0) {
    tl.fromTo(
      items,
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
  if (reasons.length > 0) {
    tl.fromTo(
      reasons,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,willChange',
      },
      '-=0.25',
    );
  }
});

const getServiceIcon = (name: string) => {
  switch (name) {
    case 'Layout':
      return Layout;
    case 'Server':
      return Server;
    case 'Layers':
      return Layers;
    default:
      return Database;
  }
};

const getReasonIcon = (name: string) => {
  switch (name) {
    case 'Code2':
      return Code2;
    case 'ShieldCheck':
      return ShieldCheck;
    default:
      return Rocket;
  }
};
</script>

<template>
  <section id="services" ref="sectionRef" class="py-12 sm:py-20 lg:py-24 relative z-10 scroll-mt-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-20">
      <!-- Part 1: Services I Offer (Image 2 & 3 clean card rhythm) -->
      <div class="space-y-10 sm:space-y-12">
        <div class="services-header max-w-2xl space-y-2.5">
          <p
            class="text-xs sm:text-sm font-semibold text-primary"
            :class="isKhmer ? '' : 'uppercase tracking-wider'"
          >
            {{ isKhmer ? 'សេវាកម្មដែលផ្តល់ជូន' : 'SERVICES' }}
          </p>
          <h2
            class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-heading"
            :class="isKhmer ? 'leading-snug' : 'leading-tight'"
          >
            {{ isKhmer ? 'អ្វីដែលខ្ញុំអាចធ្វើជូនអ្នក' : 'What I Build' }}
          </h2>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            {{
              isKhmer
                ? 'ខ្ញុំអាចធ្វើគេហទំព័រសាមញ្ញសម្រាប់អាជីវកម្ម គេហទំព័រលក់ទំនិញអនឡាញ និងបន្ថែមមុខងារពិសេសតាមដែលអ្នកចង់បាន។ ទាក់ទងមកខ្ញុំតាម Telegram។'
                : 'Practical full-stack engineering from responsive user interfaces to secure APIs and containerized deployments.'
            }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          <div
            v-for="service in SERVICES"
            :key="service.id"
            class="service-item studio-card p-6 grid grid-rows-subgrid row-span-2 gap-y-0 group"
          >
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <div
                  class="w-11 h-11 rounded-xl bg-primary/10 text-primary border border-primary/15 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-200"
                >
                  <component
                    :is="getServiceIcon(service.iconName)"
                    class="w-5 h-5"
                    aria-hidden="true"
                  />
                </div>
                <ArrowUpRight
                  class="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors"
                  aria-hidden="true"
                />
              </div>

              <div class="space-y-2">
                <h3 class="text-base sm:text-lg font-bold text-slate-900 font-heading leading-snug">
                  {{ pick(service.title) }}
                </h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {{ pick(service.description) }}
                </p>
              </div>
            </div>

            <ul class="pt-4 mt-5 border-t border-slate-100 space-y-2 content-start" role="list">
              <li
                v-for="(item, idx) in service.items"
                :key="idx"
                class="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
              >
                <Check class="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <span>{{ pick(item) }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Part 2: 3 Key Engineering Pillars (Consistent Left-Aligned Editorial Header) -->
      <div class="space-y-8 sm:space-y-10">
        <div class="max-w-2xl space-y-2.5">
          <p class="text-xs sm:text-sm font-semibold text-primary">
            ចំណុចខ្លាំង
          </p>
          <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading leading-normal">
            ហេតុផល ៣ ដែលគួរធ្វើការជាមួយខ្ញុំ
          </h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          <div
            v-for="reason in REASONS_TO_WORK"
            :key="reason.id"
            class="reason-card relative bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
          >
            <!-- Top-right crisp L-bracket accent (Image 4 signature detail) -->
            <span
              class="pointer-events-none absolute -top-0.5 -right-0.5 w-9 h-9 border-t-3 border-r-3 border-slate-900 rounded-tr-2xl transition-colors group-hover:border-primary"
              aria-hidden="true"
            />
            <!-- Bottom-left crisp L-bracket accent -->
            <span
              class="pointer-events-none absolute -bottom-0.5 -left-0.5 w-9 h-9 border-b-3 border-l-3 border-slate-900 rounded-bl-2xl transition-colors group-hover:border-primary"
              aria-hidden="true"
            />

            <div class="space-y-4">
              <div
                class="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-xs"
              >
                <component :is="getReasonIcon(reason.iconName)" class="w-5 h-5" aria-hidden="true" />
              </div>

              <h4 class="text-lg font-bold text-slate-900 font-heading leading-snug">
                {{ pick(reason.title) }}
              </h4>

              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {{ pick(reason.description) }}
              </p>
            </div>

            <div class="pt-5 mt-5">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-900 hover:text-primary transition-colors cursor-pointer py-1 min-h-11"
                @click="handleNavigate(reason.targetSection)"
              >
                <span>{{ pick(reason.actionLabel) }}</span>
                <ArrowRight
                  class="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
