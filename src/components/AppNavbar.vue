<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';
import { NAVIGATION_ITEMS, HERO_CONTENT } from '@/data/portfolioData';
import type { NavItem } from '@/types/portfolio';
import DtMonogram from '@/components/DtMonogram.vue';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useModalState } from '@/composables/useModalState';
import { useLocale } from '@/composables/useLocale';
import { Menu, X, ArrowUpRight, ArrowRight } from 'lucide-vue-next';

interface Props {
  isScrolled: boolean;
  activeSection: string;
  isHidden?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isHidden: false,
});

const emit = defineEmits<{
  (e: 'navigate', sectionId: string): void;
}>();

const { isReducedMotion } = useReducedMotion();
const { registerModal } = useModalState();
const { isKhmer, pick } = useLocale();

const isMobileMenuOpen = ref<boolean>(false);
const headerRef = ref<HTMLElement | null>(null);
let gsapCtx: gsap.Context | null = null;

const toggleMobileMenu = (): void => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const closeMobileMenu = (): void => {
  isMobileMenuOpen.value = false;
};

const handleNavClick = (item: NavItem): void => {
  emit('navigate', item.href);
  closeMobileMenu();
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
};

const handleKeyDown = (e: KeyboardEvent): void => {
  if (e.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu();
  }
};

watch(isMobileMenuOpen, (isOpen) => {
  registerModal('mobile-menu', isOpen);
});

watch(
  () => props.isHidden,
  (hidden) => {
    if (hidden && isMobileMenuOpen.value) {
      closeMobileMenu();
    }
  },
);

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeyDown);

    if (!isReducedMotion.value && headerRef.value) {
      gsapCtx = gsap.context(() => {
        gsap.fromTo(
          headerRef.value,
          { y: -16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            delay: 0.04,
            clearProps: 'transform,opacity',
          },
        );
      }, headerRef.value);
    }
  }
});

onUnmounted(() => {
  if (gsapCtx) {
    gsapCtx.revert();
    gsapCtx = null;
  }
  registerModal('mobile-menu', false);
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeyDown);
  }
});
</script>

<template>
  <header
    ref="headerRef"
    class="fixed top-0 left-0 right-0 z-40 w-full transition-transform duration-300 ease-out pointer-events-none"
    :class="[props.isHidden ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100']"
    :aria-hidden="props.isHidden"
  >
    <!-- Smooth Floating Card -> Full-Width Sticky Header (Zero border flash, 60fps easing) -->
    <div
      class="pointer-events-auto w-full flex justify-center navbar-outer"
      :class="props.isScrolled ? 'pt-0 px-0' : 'pt-3 sm:pt-4 px-4 sm:px-6 lg:px-8'"
    >
      <div
        class="w-full mx-auto bg-white navbar-surface"
        :class="
          props.isScrolled
            ? 'navbar-surface--scrolled px-4 sm:px-6 lg:px-8 py-2.5'
            : 'navbar-surface--floating px-3.5 sm:px-5 py-2'
        "
      >
        <div class="w-full max-w-[68rem] mx-auto flex items-center justify-between gap-2">
            <!-- Brand Identity (Left) -->
            <a
              href="#home"
              class="flex items-center gap-2.5 group rounded-full pl-0.5 pr-2 py-0.5 transition-opacity hover:opacity-90 select-none cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
              :aria-label="isKhmer ? 'ទៅទំព័រដើម' : 'Back to top'"
              @click.prevent="handleNavClick({ label: { km: 'ទំព័រដើម', en: 'Home' }, href: '#home' })"
            >
              <DtMonogram size-class="w-8 h-8 sm:w-9 sm:h-9" icon-class="w-4 h-3.5" />
              <div class="flex flex-col text-left">
                <span class="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  {{ isKhmer ? HERO_CONTENT.khmerName : HERO_CONTENT.name }}
                </span>
                <span class="text-xs font-medium text-slate-500 hidden xl:inline leading-none">
                  {{ pick(HERO_CONTENT.roleTitle) }}
                </span>
              </div>
            </a>

            <!-- Center Desktop Links -->
            <nav
              class="hidden lg:flex items-center gap-1"
              :aria-label="isKhmer ? 'ម៉ឺនុយ' : 'Primary navigation'"
            >
              <a
                v-for="item in NAVIGATION_ITEMS"
                :key="item.href"
                :href="item.href"
                class="px-3 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-colors select-none cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
                :class="[
                  props.activeSection === item.href.replace('#', '')
                    ? 'text-primary bg-primary/10 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100',
                ]"
                @click.prevent="handleNavClick(item)"
              >
                {{ pick(item.label) }}
              </a>
            </nav>

            <!-- Right Actions: Primary Ink Pill CTA -->
            <div class="flex items-center gap-2 shrink-0">
              <!-- High-Contrast Pill CTA (Desktop & Tablet) -->
              <a
                href="#contact"
                class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full text-white bg-slate-900 hover:bg-primary transition-colors shadow-xs select-none cursor-pointer min-h-9 outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
                @click.prevent="
                  handleNavClick({ label: { km: 'ទំនាក់ទំនង', en: 'Contact' }, href: '#contact' })
                "
              >
                <span>{{ isKhmer ? 'ទាក់ទងខ្ញុំ' : 'Book a Call' }}</span>
                <ArrowUpRight class="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <!-- Mobile Hamburger Button (44x44px touch target) -->
              <button
                type="button"
                class="lg:hidden w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-900 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer transition-colors"
                :aria-expanded="isMobileMenuOpen"
                :aria-label="isKhmer ? 'បើក ឬបិទម៉ឺនុយ' : 'Toggle menu'"
                @click="toggleMobileMenu"
              >
                <Menu v-if="!isMobileMenuOpen" class="w-5 h-5" />
                <X v-else class="w-5 h-5" />
              </button>
            </div>
        </div>
      </div>
    </div>

    <!-- Mobile Drawer Overlay Menu -->
    <Transition name="mobile-drawer">
      <div
        v-if="isMobileMenuOpen"
        class="lg:hidden w-full pointer-events-auto"
        :class="[
          props.isScrolled ? 'bg-white border-b border-slate-200 shadow-lg' : 'px-4 pt-2',
        ]"
      >
        <div
          class="w-full"
          :class="[
            props.isScrolled
              ? 'w-full px-4 sm:px-6 py-4 max-h-[calc(100dvh-5rem)] overflow-y-auto'
              : 'max-w-[68rem] mx-auto bg-white border border-slate-200 rounded-2xl shadow-lg p-4 max-h-[calc(100dvh-5.5rem)] overflow-y-auto',
          ]"
        >
          <nav class="flex flex-col space-y-1">
            <a
              v-for="item in NAVIGATION_ITEMS"
              :key="item.href"
              :href="item.href"
              class="flex items-center justify-between px-4 py-2.5 text-sm font-medium rounded-xl transition-colors min-h-11"
              :class="[
                props.activeSection === item.href.replace('#', '')
                  ? 'bg-primary/10 text-primary font-semibold'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900',
              ]"
              @click.prevent="handleNavClick(item)"
            >
              <span>{{ pick(item.label) }}</span>
              <ArrowRight
                v-if="props.activeSection === item.href.replace('#', '')"
                class="w-4 h-4 text-primary shrink-0"
                aria-hidden="true"
              />
            </a>

            <div class="pt-3 mt-2 border-t border-slate-200 flex items-center">
              <a
                href="#contact"
                class="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-slate-900 hover:bg-primary text-white font-semibold text-sm min-h-11 cursor-pointer transition-colors"
                @click.prevent="
                  handleNavClick({ label: { km: 'ទំនាក់ទំនង', en: 'Contact' }, href: '#contact' })
                "
              >
                <span>ទាក់ទងខ្ញុំ</span>
                <ArrowUpRight class="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.navbar-outer {
  transition: padding 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.navbar-surface {
  border-style: solid;
  border-width: 1px;
  transition:
    max-width 320ms cubic-bezier(0.22, 1, 0.36, 1),
    border-radius 320ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 260ms ease,
    box-shadow 260ms ease,
    padding 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.navbar-surface--floating {
  max-width: 68rem; /* same as the page content: max-w-6xl minus its side padding */
  border-radius: 1rem;
  border-color: var(--slate-200);
  box-shadow: 0 2px 10px -2px var(--color-shadow);
}

.navbar-surface--scrolled {
  max-width: 100vw;
  border-radius: 0;
  border-top-color: transparent;
  border-left-color: transparent;
  border-right-color: transparent;
  border-bottom-color: var(--slate-200);
  box-shadow: 0 1px 3px 0 var(--color-shadow);
}

.mobile-drawer-enter-active,
.mobile-drawer-leave-active {
  transition:
    opacity 0.2s ease-out,
    transform 0.2s ease-out;
}

.mobile-drawer-enter-from,
.mobile-drawer-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
