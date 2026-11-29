<script setup lang="ts">
import { computed, provide } from 'vue';
import { RouterView, useRoute, type RouteLocationNormalizedLoaded } from 'vue-router';
import LiquidBackground from '@/components/LiquidBackground.vue';
import AppNavbar from '@/components/AppNavbar.vue';
import AppFooter from '@/components/AppFooter.vue';

import { useScrollObserver } from '@/composables/useScrollObserver';
import { useSmoothScroll } from '@/composables/useSmoothScroll';
import { useReducedMotion } from '@/composables/useReducedMotion';

const route = useRoute();
const { isReducedMotion } = useReducedMotion();

const isHeaderHidden = computed<boolean>(() => {
  return Boolean(route.meta?.hideNavbar);
});

const smoothScroll = useSmoothScroll();
provide('smoothScroll', smoothScroll);

const sectionIds = [
  'home',
  'about',
  'services',
  'skills',
  'projects',
  'experience',
  'process',
  'contact',
] as const;
const { isScrolled, activeSection, scrollToSection } = useScrollObserver(sectionIds, smoothScroll);

const getRouteKey = (currentRoute: RouteLocationNormalizedLoaded): string => {
  if (currentRoute.meta?.viewKey) {
    return String(currentRoute.meta.viewKey);
  }
  if (currentRoute.meta?.sectionId) {
    return 'home-view';
  }
  return (currentRoute.name as string) || currentRoute.path;
};

provide('scrollToSection', scrollToSection);
provide('activeSection', activeSection);

const handleNavigate = (sectionId: string): void => {
  scrollToSection(sectionId);
};
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink flex flex-col relative selection:bg-primary selection:text-white">
    <LiquidBackground />

    <AppNavbar
      :is-scrolled="isScrolled"
      :active-section="activeSection"
      :is-hidden="isHeaderHidden"
      @navigate="handleNavigate"
    />

    <main class="flex-1 w-full relative z-10 route-transition-container">
      <RouterView v-slot="{ Component, route: currentRoute }">
        <Transition :name="isReducedMotion ? 'page-fade' : 'page-pan'" mode="out-in">
          <component :is="Component" :key="getRouteKey(currentRoute)" class="w-full" />
        </Transition>
      </RouterView>
    </main>

    <AppFooter />
  </div>
</template>
