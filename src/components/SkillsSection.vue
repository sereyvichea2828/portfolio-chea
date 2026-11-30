<script setup lang="ts">
import { ref, nextTick } from 'vue';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_GROUPS, SKILL_METRICS } from '@/data/portfolioData';
import { useGsapScrollTrigger } from '@/composables/useGsapScrollTrigger';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useLocale } from '@/composables/useLocale';
import TechnologyLogo from '@/components/TechnologyLogo.vue';
import { ArrowRight } from 'lucide-vue-next';

gsap.registerPlugin(Flip, ScrollTrigger);

const emit = defineEmits<{
  (e: 'navigate', sectionId: string): void;
}>();

const handleNavigate = (targetId: string): void => {
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  emit('navigate', targetId);
};

interface PrimaryTool {
  name: string;
  role: { km: string; en: string };
}

const sectionRef = ref<HTMLElement | null>(null);
const activeTab = ref<string>('all');
const { isReducedMotion } = useReducedMotion();
const { isKhmer, pick } = useLocale();

const primaryStack: readonly PrimaryTool[] = [
  { name: 'Vue 3', role: { km: 'ផ្ទៃមុខ UI', en: 'Frontend UI' } },
  { name: 'TypeScript', role: { km: 'ប្រភេទកូដ', en: 'Type Safety' } },
  { name: 'Tailwind CSS', role: { km: 'ប្រព័ន្ធរចនា', en: 'Styling' } },
  { name: 'Node.js', role: { km: 'Server', en: 'Backend' } },
  { name: 'PostgreSQL', role: { km: 'មូលដ្ឋានទិន្នន័យ', en: 'Database' } },
  { name: 'Docker', role: { km: 'Container', en: 'Containers' } },
] as const;

const tabs = [
  { id: 'all', label: { km: 'ទាំងអស់', en: 'All' } },
  { id: 'frontend', label: { km: 'Frontend', en: 'Frontend' } },
  { id: 'backend', label: { km: 'Backend', en: 'Backend' } },
  { id: 'database', label: { km: 'Database', en: 'Databases' } },
  { id: 'tools', label: { km: 'ឧបករណ៍ & DevOps', en: 'DevOps & Tools' } },
] as const;

// One light tint + one arc colour per skill gauge, all from the blue palette
const gaugeTones = [
  { soft: '#E3EEF6', strong: '#0A4174' },
  { soft: '#E6F2FB', strong: '#49769F' },
  { soft: '#E4F0F3', strong: '#4E8EA2' },
  { soft: '#EAF4F6', strong: '#6EA2B3' },
] as const;

const selectCategoryTab = async (tabId: string): Promise<void> => {
  if (activeTab.value === tabId) return;

  if (isReducedMotion.value || !sectionRef.value) {
    activeTab.value = tabId;
    await nextTick();
    ScrollTrigger.refresh();
    return;
  }

  const groupEls = gsap.utils.toArray<HTMLElement>('.category-group', sectionRef.value);
  const flipState = Flip.getState(groupEls);

  activeTab.value = tabId;
  await nextTick();

  Flip.from(flipState, {
    duration: 0.4,
    ease: 'editorialOut',
    simple: true,
    scale: false,
    stagger: 0.04,
    onEnter: (elements) =>
      gsap.fromTo(
        elements,
        { autoAlpha: 0, y: 10 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.32,
          ease: 'editorialOut',
          clearProps: 'transform,willChange',
        },
      ),
    onComplete: () => {
      ScrollTrigger.refresh();
    },
  });
};

useGsapScrollTrigger(sectionRef, ({ tl, container }) => {
  if (isReducedMotion.value) {
    const all = container.querySelectorAll(
      '.skills-header, .metrics-grid, .primary-stack-strip, .category-group',
    );
    all.forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    return;
  }

  const header = container.querySelector('.skills-header');
  const metrics = container.querySelector('.metrics-grid');
  const strip = container.querySelector('.primary-stack-strip');
  const groups = container.querySelectorAll('.category-group');

  if (header) {
    tl.fromTo(
      header,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform,opacity,willChange' },
    );
  }
  if (metrics) {
    tl.fromTo(
      metrics,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', clearProps: 'transform,opacity,willChange' },
      '-=0.3',
    );
  }
  if (strip) {
    tl.fromTo(
      strip,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', clearProps: 'transform,opacity,willChange' },
      '-=0.3',
    );
  }
  if (groups.length > 0) {
    tl.fromTo(
      groups,
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity,willChange',
      },
      '-=0.25',
    );
  }
});
</script>

<template>
  <section id="skills" ref="sectionRef" class="py-12 sm:py-20 lg:py-24 relative z-10 scroll-mt-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
      <!-- 1. Section Header -->
      <div class="skills-header max-w-2xl space-y-2.5">
        <p
          class="text-xs sm:text-sm font-semibold text-primary"
          :class="isKhmer ? '' : 'uppercase tracking-wider'"
        >
          {{ isKhmer ? 'ជំនាញ និងបច្ចេកវិទ្យា' : 'TECHNOLOGIES' }}
        </p>
        <h2
          class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-heading"
          :class="isKhmer ? 'leading-snug' : 'leading-tight'"
        >
          {{ isKhmer ? 'បច្ចេកវិទ្យាដែលខ្ញុំប្រើ' : 'Technologies & Core Proficiency' }}
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          {{
            isKhmer
              ? 'ភាសាកូដ និងឧបករណ៍ដែលខ្ញុំប្រើប្រចាំថ្ងៃ ដើម្បីបង្កើតវេបសាយ និងប្រព័ន្ធ។'
              : 'Frameworks, languages, and infrastructure tools I use regularly to ship reliable software.'
          }}
        </p>
      </div>

      <!-- 2. Skill gauges on a light panel with soft curves (2x2 on phone & tablet, 4-col on desktop) -->
      <div class="metrics-grid relative overflow-hidden rounded-3xl bg-accent-subtle p-3 sm:p-6">
        <!-- Background curves (stretching is safe here: soft shapes only, no strokes or corners) -->
        <svg
          class="pointer-events-none absolute inset-0 w-full h-full"
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 150 C 200 40, 420 260, 660 170 S 1040 30, 1200 120 V400 H0 Z"
            fill="#BDD8E9"
            opacity="0.55"
          />
          <path
            d="M0 290 C 240 200, 460 380, 760 285 S 1060 200, 1200 260 V400 H0 Z"
            fill="#7BBDE8"
            opacity="0.3"
          />
        </svg>

        <ul class="relative grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5" role="list">
          <li
            v-for="(metric, index) in SKILL_METRICS"
            :key="metric.id"
            class="flex flex-col overflow-hidden rounded-3xl bg-white text-center shadow-sm"
          >
            <!-- Tinted header with a curved lower edge -->
            <div
              class="relative px-3 pt-4 pb-6 sm:pt-6 sm:pb-8"
              :style="{ backgroundColor: gaugeTones[index % gaugeTones.length].soft }"
            >
              <div class="relative mx-auto w-24 sm:w-32 aspect-square">
                <!-- 270° arc: pathLength=100 means 75 units is the full sweep -->
                <svg class="w-full h-full rotate-[135deg]" viewBox="0 0 120 120" aria-hidden="true">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-width="10"
                    stroke-linecap="round"
                    pathLength="100"
                    stroke-dasharray="75 100"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    :stroke="gaugeTones[index % gaugeTones.length].strong"
                    stroke-width="10"
                    stroke-linecap="round"
                    pathLength="100"
                    :stroke-dasharray="`${metric.percentage * 0.75} 100`"
                  />
                </svg>
                <span
                  class="absolute inset-0 flex items-center justify-center text-xl sm:text-3xl font-extrabold text-slate-900 font-heading"
                >
                  {{ metric.percentage }}%
                </span>
              </div>
              <svg
                class="absolute inset-x-0 -bottom-px w-full h-5 sm:h-7"
                viewBox="0 0 200 30"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0 22 C 50 -4, 130 -4, 200 18 V30 H0 Z" fill="#FFFFFF" />
              </svg>
            </div>

            <div class="flex-1 px-3 pt-1 pb-4 sm:px-4 sm:pb-5 space-y-2">
              <p class="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                {{ pick(metric.title) }}
              </p>
              <ul class="flex flex-wrap justify-center gap-1" role="list">
                <li
                  v-for="tool in pick(metric.summary).split(', ')"
                  :key="tool"
                  class="rounded-full px-2 py-0.5 text-[11px] font-medium text-slate-700"
                  :style="{ backgroundColor: gaugeTones[index % gaugeTones.length].soft }"
                >
                  {{ tool }}
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>

      <!-- 3. Technologies I Use Tile Strip (Directly inspired by Image 3) -->
      <div class="primary-stack-strip space-y-4">
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold text-slate-500">
            {{ isKhmer ? 'បច្ចេកវិទ្យាប្រើប្រចាំថ្ងៃ' : 'Core Production Stack' }}
          </span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          <div
            v-for="tool in primaryStack"
            :key="tool.name"
            class="bg-white border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2.5 shadow-2xs hover:border-slate-300 transition-colors"
          >
            <div class="w-8 h-8 flex items-center justify-center">
              <TechnologyLogo :name="tool.name" size-class="w-7 h-7" />
            </div>
            <div>
              <p class="text-xs sm:text-sm font-bold text-slate-900 font-heading leading-tight">
                {{ tool.name }}
              </p>
              <p class="text-xs text-slate-500 mt-0.5">
                {{ pick(tool.role) }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- 4. Category Filter Pills (GSAP Flip enabled) -->
      <div class="space-y-8">
        <div
          role="tablist"
          aria-label="Skill Categories"
          class="flex flex-wrap items-center gap-2"
        >
          <button
            v-for="tab in tabs"
            :key="tab.id"
            role="tab"
            :aria-selected="activeTab === tab.id"
            type="button"
            class="text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 px-4 py-2 rounded-full min-h-11 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary select-none"
            :class="[
              activeTab === tab.id
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200',
            ]"
            @click="selectCategoryTab(tab.id)"
          >
            {{ pick(tab.label) }}
          </button>
        </div>

        <!-- Technical Category Lists -->
        <div class="space-y-8">
          <div
            v-for="group in SKILL_GROUPS"
            :key="group.id"
            v-show="activeTab === 'all' || activeTab === group.id"
            class="category-group studio-card p-6 sm:p-7 space-y-6"
          >
            <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-slate-100">
              <div class="space-y-1">
                <h3 class="text-lg font-bold text-slate-900 font-heading">
                  {{ pick(group.title) }}
                </h3>
                <p class="text-xs sm:text-sm text-slate-500">
                  {{ pick(group.subtitle) }}
                </p>
              </div>
              <span class="text-xs font-semibold text-primary shrink-0">
                {{ group.skills.length }} {{ isKhmer ? 'បច្ចេកវិទ្យា' : 'technologies' }}
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div
                v-for="skill in group.skills"
                :key="skill.name"
                class="flex items-start gap-3.5"
              >
                <div class="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0 mt-0.5">
                  <TechnologyLogo :name="skill.name" size-class="w-5 h-5" />
                </div>
                <div class="flex-1 min-w-0">
                  <h4 class="text-sm font-bold text-slate-900 font-heading truncate">
                    {{ skill.name }}
                  </h4>
                  <p class="text-xs text-slate-600 leading-relaxed mt-1">
                    {{ pick(skill.highlight) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quiet Link to Projects -->
      <div class="pt-4 border-t border-slate-200 flex items-center">
        <button
          type="button"
          class="font-semibold text-sm text-slate-900 hover:text-primary transition-colors inline-flex items-center gap-1.5 cursor-pointer py-2 min-h-11"
          @click="handleNavigate('#projects')"
        >
          <span>{{
            isKhmer
              ? 'មើលស្នាដៃដែលប្រើបច្ចេកវិទ្យាទាំងនេះ'
              : 'Explore live projects built with this stack'
          }}</span>
          <ArrowRight class="w-4 h-4 text-primary" aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
