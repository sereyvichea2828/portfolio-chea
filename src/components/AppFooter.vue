<script setup lang="ts">
import { inject } from 'vue';
import { CONTACT_INFO, HERO_CONTENT, NAVIGATION_ITEMS } from '@/data/portfolioData';
import DtMonogram from '@/components/DtMonogram.vue';
import { useLocale } from '@/composables/useLocale';
import { ArrowUpRight, Github, Linkedin, Mail, ArrowUp } from 'lucide-vue-next';
import type { SmoothScrollController } from '@/composables/useSmoothScroll';

const currentYear = new Date().getFullYear();
const { isKhmer, pick } = useLocale();

const scrollToSection = inject<(sectionId: string, updateUrl?: boolean) => void>('scrollToSection');
const smoothScroll = inject<SmoothScrollController>('smoothScroll');

const handleNavClick = (href: string): void => {
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  const cleanId = href.replace('#', '').replace('/', '') || 'home';
  if (scrollToSection) {
    scrollToSection(cleanId, true);
  } else if (typeof window !== 'undefined') {
    document.getElementById(cleanId)?.scrollIntoView({ behavior: 'smooth' });
  }
};

const scrollToTop = (): void => {
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  if (smoothScroll) {
    smoothScroll.scrollTo(0, { offset: 0, duration: 0.75 });
  } else if (scrollToSection) {
    scrollToSection('home', true);
  } else if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

const socialLinks = [
  {
    name: 'GitHub',
    handle: '@sereyvichea2828',
    url: 'https://github.com/sereyvichea2828',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    handle: 'Try Sereyvichea',
    url: 'https://www.linkedin.com/in/try-sereyvichea-8a890a436/',
    icon: Linkedin,
  },
  {
    name: 'អ៊ីមែល',
    handle: CONTACT_INFO.email,
    url: `mailto:${CONTACT_INFO.email}`,
    icon: Mail,
  },
] as const;
</script>

<template>
  <footer class="w-full relative z-10 bg-white border-t border-slate-200 pt-10 pb-6 text-slate-900">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
        <!-- Column 1: Identity -->
        <div class="lg:col-span-5 space-y-4">
          <div class="flex items-center gap-3">
            <DtMonogram size-class="w-10 h-10" icon-class="w-5 h-4" />
            <div>
              <h3 class="text-base sm:text-lg font-bold text-slate-900 font-heading">
                {{ isKhmer ? HERO_CONTENT.khmerName : HERO_CONTENT.name }}
              </h3>
              <p class="text-xs font-medium text-primary">
                {{ pick(HERO_CONTENT.roleTitle) }}
              </p>
            </div>
          </div>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
            {{
              isKhmer
                ? 'រៀបចំ និងសាងសង់គេហទំព័រទំនើប សេវាកម្ម Server និងមូលដ្ឋានទិន្នន័យឱ្យដំណើរការលឿន សុវត្ថិភាព និងងាយស្រួលថែទាំ។'
                : 'Designing and engineering fast web applications, dependable APIs, and clean database systems.'
            }}
          </p>
        </div>

        <!-- Column 2: Quick Links -->
        <div class="lg:col-span-3 space-y-3">
          <h4 class="text-xs font-bold text-slate-900">
            {{ isKhmer ? 'ផ្នែកសំខាន់ៗ' : 'Navigation' }}
          </h4>
          <nav class="grid grid-cols-2 gap-y-2 gap-x-4" aria-label="Footer navigation">
            <a
              v-for="item in NAVIGATION_ITEMS"
              :key="item.href"
              :href="item.href"
              class="text-xs sm:text-sm font-medium text-slate-600 hover:text-primary transition-colors py-1"
              @click.prevent="handleNavClick(item.href)"
            >
              {{ pick(item.label) }}
            </a>
          </nav>
        </div>

        <!-- Column 3: Direct Channels -->
        <div class="lg:col-span-4 space-y-3">
          <h4 class="text-xs font-bold text-slate-900">
            {{ isKhmer ? 'បណ្តាញទំនាក់ទំនង' : 'Connect' }}
          </h4>
          <div class="flex flex-col space-y-2">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors text-xs min-h-11"
            >
              <div class="flex items-center gap-2.5 min-w-0">
                <component
                  :is="social.icon"
                  class="w-4 h-4 text-slate-500 group-hover:text-primary transition-colors shrink-0"
                />
                <span class="font-semibold text-slate-900 truncate">{{ social.name }}</span>
                <span class="text-slate-400 hidden sm:inline">/</span>
                <span class="text-slate-500 truncate hidden sm:inline">{{ social.handle }}</span>
              </div>
              <ArrowUpRight class="w-3.5 h-3.5 text-slate-400 group-hover:text-primary shrink-0" />
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom Baseline -->
      <div
        class="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500"
      >
        <p class="text-center sm:text-left">
          © {{ currentYear }} {{ isKhmer ? HERO_CONTENT.khmerName : HERO_CONTENT.name }} (DyteTech).
          {{ isKhmer ? 'រក្សាសិទ្ធិគ្រប់យ៉ាង។' : 'All rights reserved.' }}
        </p>

        <button
          type="button"
          class="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-primary transition-colors cursor-pointer py-2 min-h-11"
          @click="scrollToTop"
        >
          <span>{{ isKhmer ? 'ត្រឡប់ទៅខាងលើ' : 'Back to top' }}</span>
          <ArrowUp class="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </footer>
</template>
