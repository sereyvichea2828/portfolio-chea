<script setup lang="ts">
import {
  ref,
  watch,
  inject,
  onMounted,
  nextTick,
  defineAsyncComponent,
} from 'vue';
import { useRouter, useRoute } from 'vue-router';
import HeroSection from '@/components/HeroSection.vue';
import AboutSection from '@/components/AboutSection.vue';
import ServicesSection from '@/components/ServicesSection.vue';
import SkillsSection from '@/components/SkillsSection.vue';
import ProjectsSection from '@/components/ProjectsSection.vue';
import ExperienceSection from '@/components/ExperienceSection.vue';
import ProcessSection from '@/components/ProcessSection.vue';
import ContactSection from '@/components/ContactSection.vue';

const ResumeModal = defineAsyncComponent(() => import('@/components/ResumeModal.vue'));

const router = useRouter();
const route = useRoute();

const isResumeModalOpen = ref<boolean>(false);
const previousPath = ref<string>('/');

const scrollToSection =
  inject<(sectionId: string, updateUrl?: boolean, pushHistory?: boolean) => void>(
    'scrollToSection',
  );

onMounted(async () => {
  if (route.path === '/resume' || scrollToSection) return;
  const sectionId = typeof route.meta.sectionId === 'string' ? route.meta.sectionId : 'home';
  await nextTick();
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: 'auto',
    block: 'start',
  });
});

watch(
  () => route.path,
  (path) => {
    if (path === '/resume') {
      isResumeModalOpen.value = true;
    } else if (isResumeModalOpen.value) {
      isResumeModalOpen.value = false;
    }
  },
  { immediate: true },
);

const handleNavigate = (sectionId: string): void => {
  const cleanId = sectionId.replace('#', '').replace('/', '') || 'home';
  if (scrollToSection) {
    scrollToSection(cleanId, true);
  } else {
    const targetPath = cleanId === 'home' ? '/' : `/${cleanId}`;
    router.push(targetPath).catch(() => {});
  }
};

const openResumeModal = (): void => {
  previousPath.value = route.path !== '/resume' ? route.fullPath : '/';
  isResumeModalOpen.value = true;
  if (route.path !== '/resume') {
    router.push('/resume').catch(() => {});
  }
};

const closeResumeModal = (): void => {
  isResumeModalOpen.value = false;
  if (route.path === '/resume') {
    router.push(previousPath.value || '/').catch(() => {});
  }
};
</script>

<template>
  <div class="relative z-10 w-full overflow-x-clip">
    <HeroSection @navigate="handleNavigate" @open-resume="openResumeModal" />

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div class="w-full h-px bg-slate-200/80" />
    </div>

    <AboutSection />

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div class="w-full h-px bg-slate-200/80" />
    </div>

    <ServicesSection @navigate="handleNavigate" />

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div class="w-full h-px bg-slate-200/80" />
    </div>

    <SkillsSection @navigate="handleNavigate" />

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div class="w-full h-px bg-slate-200/80" />
    </div>

    <ProjectsSection />

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div class="w-full h-px bg-slate-200/80" />
    </div>

    <ExperienceSection />

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div class="w-full h-px bg-slate-200/80" />
    </div>

    <ProcessSection />

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div class="w-full h-px bg-slate-200/80" />
    </div>

    <ContactSection />

    <ResumeModal v-if="isResumeModalOpen" :is-open="isResumeModalOpen" @close="closeResumeModal" />
  </div>
</template>
