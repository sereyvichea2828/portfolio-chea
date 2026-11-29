<script setup lang="ts">
import type { Project } from '@/types/portfolio';
import { useLocale } from '@/composables/useLocale';
import ProjectPreview from '@/components/ProjectPreview.vue';
import { ArrowUpRight, ArrowRight } from 'lucide-vue-next';

interface Props {
  project: Project;
  index?: number;
  showPreview?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  index: undefined,
  showPreview: true,
});

const emit = defineEmits<{
  (e: 'select-case-study', project: Project, event?: MouseEvent | KeyboardEvent): void;
}>();

const { isKhmer, pick } = useLocale();

const handleOpenCaseStudy = (event?: MouseEvent | KeyboardEvent): void => {
  emit('select-case-study', props.project, event);
};
</script>

<template>
  <article class="studio-card overflow-hidden flex flex-col justify-between group">
    <!-- Top Screenshot Preview Frame (Image 3 card structure) -->
    <div>
      <div
        v-if="props.showPreview"
        :id="`project-card-${props.project.id}`"
        class="relative w-full aspect-16/10 bg-slate-100 border-b border-slate-200 overflow-hidden cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        role="button"
        tabindex="0"
        :aria-label="
          isKhmer
            ? `បើកមើលព័ត៌មានលម្អិត ${pick(props.project.title)}`
            : `Inspect ${pick(props.project.title)}`
        "
        @click="handleOpenCaseStudy($event)"
        @keydown.enter.prevent="handleOpenCaseStudy($event)"
        @keydown.space.prevent="handleOpenCaseStudy($event)"
      >
        <ProjectPreview :project="props.project" />
      </div>

      <!-- Content Body -->
      <div class="p-5 sm:p-6 space-y-2.5">
        <div class="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span class="font-semibold text-primary">
            {{ pick(props.project.category) }}
          </span>
          <span v-if="props.index !== undefined" class="font-mono text-slate-400">
            0{{ props.index }}
          </span>
        </div>

        <h3 class="text-base sm:text-lg font-bold font-heading text-slate-900 leading-snug">
          <button
            type="button"
            class="text-left hover:text-primary transition-colors cursor-pointer"
            @click="handleOpenCaseStudy($event)"
          >
            {{ pick(props.project.title) }}
          </button>
        </h3>

        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {{ pick(props.project.description) }}
        </p>
      </div>
    </div>

    <!-- Bottom Action Row (Guaranteed >=44px touch targets on phones) -->
    <div class="px-5 sm:px-6 pb-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-1.5 min-w-0">
        <a
          v-if="props.project.demoUrl"
          :href="props.project.demoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 hover:text-primary transition-colors min-h-11 px-1"
          @click.stop
        >
          <span>{{ isKhmer ? 'បើកមើលផ្ទាល់' : 'Live Demo' }}</span>
          <ArrowUpRight class="w-3.5 h-3.5 text-primary" aria-hidden="true" />
        </a>
        <span v-else class="text-xs text-slate-500 truncate">
          {{ props.project.tags.slice(0, 2).join(' / ') }}
        </span>
      </div>

      <button
        type="button"
        class="w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        :aria-label="isKhmer ? 'មើលព័ត៌មានលម្អិត' : 'View case study'"
        @click="handleOpenCaseStudy($event)"
      >
        <ArrowRight class="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  </article>
</template>
