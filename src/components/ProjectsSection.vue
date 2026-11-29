<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { PROJECTS } from '@/data/portfolioData';
import type { Project } from '@/types/portfolio';
import { useGsapScrollTrigger } from '@/composables/useGsapScrollTrigger';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useLocale } from '@/composables/useLocale';
import ProjectCard from '@/components/ProjectCard.vue';
import ProjectModal from '@/components/ProjectModal.vue';
import { ArrowUpRight } from 'lucide-vue-next';

export interface OriginRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const sectionRef = ref<HTMLElement | null>(null);
const { isReducedMotion } = useReducedMotion();
const { isKhmer } = useLocale();

useGsapScrollTrigger(sectionRef, ({ tl, container }) => {
  if (isReducedMotion.value) {
    const all = container.querySelectorAll('.projects-header, .project-grid-card');
    all.forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    return;
  }

  const header = container.querySelector('.projects-header');
  const cards = container.querySelectorAll('.project-grid-card');

  if (header) {
    tl.fromTo(
      header,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform,willChange' },
    );
  }
  if (cards.length > 0) {
    tl.fromTo(
      cards,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,willChange',
      },
      '-=0.3',
    );
  }
});

const selectedCaseStudy = ref<Project | null>(null);
const isModalOpen = ref<boolean>(false);
const activeOriginRect = ref<OriginRect | null>(null);

const route = useRoute();
watch(
  () => route?.path,
  (newPath, oldPath) => {
    if (newPath !== oldPath && isModalOpen.value) {
      closeCaseStudy();
    }
  },
);

const openCaseStudy = (project: Project, event?: MouseEvent | KeyboardEvent): void => {
  selectedCaseStudy.value = project;

  const cardEl = document.getElementById(`project-card-${project.id}`);
  if (cardEl) {
    const rect = cardEl.getBoundingClientRect();
    activeOriginRect.value = {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    };
  } else if (event?.currentTarget instanceof HTMLElement) {
    const rect = event.currentTarget.getBoundingClientRect();
    activeOriginRect.value = {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    };
  } else {
    activeOriginRect.value = null;
  }

  isModalOpen.value = true;
};

const closeCaseStudy = (): void => {
  isModalOpen.value = false;
};
</script>

<template>
  <section id="projects" ref="sectionRef" class="py-12 sm:py-20 lg:py-24 relative z-10 scroll-mt-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
      <!-- Header Row: Title Left + GitHub Pill Right (Inspired by Image 3 Selected Work) -->
      <div class="projects-header flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div class="max-w-2xl space-y-2.5">
          <p
            class="text-xs sm:text-sm font-semibold text-primary"
            :class="isKhmer ? '' : 'uppercase tracking-wider'"
          >
            {{ isKhmer ? 'ស្នាដៃគម្រោង' : 'SELECTED WORK' }}
          </p>
          <h2
            class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-heading"
            :class="isKhmer ? 'leading-snug' : 'leading-tight'"
          >
            {{ isKhmer ? 'គម្រោងជាក់ស្តែងដែលខ្ញុំបានបង្កើត' : 'Selected Projects' }}
          </h2>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            {{
              isKhmer
                ? 'ប្រព័ន្ធគេហទំព័រ និងកម្មវិធីដែលបានអភិវឌ្ឍឡើងដើម្បីដោះស្រាយបញ្ហាពិតប្រាកដ។ ចុចលើកាតនីមួយៗដើម្បីមើលព័ត៌មានលម្អិត។'
                : 'Real applications built for campus operations, mathematical scheduling, and embedded hardware telemetry.'
            }}
          </p>
        </div>

        <a
          href="https://github.com/sereyvichea2828"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-studio-outline w-full sm:w-auto justify-center shrink-0 self-start sm:self-end text-xs"
        >
          <span>{{ isKhmer ? 'មើលកូដលើ GitHub' : 'View All on GitHub' }}</span>
          <ArrowUpRight class="w-3.5 h-3.5 text-primary" aria-hidden="true" />
        </a>
      </div>

      <!-- 3-Column Selected Work Grid (Image 3 Showcase Architecture) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProjectCard
          v-for="(project, index) in PROJECTS"
          :key="project.id"
          :project="project"
          :index="index + 1"
          :show-preview="true"
          class="project-grid-card"
          @select-case-study="openCaseStudy"
        />
      </div>

      <!-- Case Study Modal (Canva Succession GSAP Transition) -->
      <ProjectModal
        :project="selectedCaseStudy"
        :is-open="isModalOpen"
        :origin-rect="activeOriginRect"
        @close="closeCaseStudy"
      />
    </div>
  </section>
</template>
