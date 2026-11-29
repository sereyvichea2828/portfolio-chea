import { shallowRef, type ShallowRef } from 'vue';
import type Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useReducedMotion } from '@/composables/useReducedMotion';

gsap.registerPlugin(ScrollToPlugin);

export function getGlobalLenis(): Lenis | null {
  return null;
}

export function startGlobalLenis(): void {
  // Native scrolling is always active unless body.overflow-hidden is set by a modal.
}

export function stopGlobalLenis(): void {
  // Handled natively via body.overflow-hidden in useModalState.
}

export interface SmoothScrollController {
  lenis: ShallowRef<Lenis | null>;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: {
      offset?: number;
      duration?: number;
      immediate?: boolean;
      force?: boolean;
      onComplete?: () => void;
    },
  ) => void;
  stop: () => void;
  start: () => void;
}

export function useSmoothScroll(): SmoothScrollController {
  const lenisRef = shallowRef<Lenis | null>(null);
  const { isReducedMotion } = useReducedMotion();

  const resolveTargetY = (target: string | number | HTMLElement, navOffset: number): number | null => {
    if (typeof window === 'undefined') return null;

    if (typeof target === 'number') {
      return Math.max(0, target + navOffset);
    }

    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return null;

    const top = el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) + navOffset;
    return Math.max(0, top);
  };

  const scrollTo = (
    target: string | number | HTMLElement,
    options?: {
      offset?: number;
      duration?: number;
      immediate?: boolean;
      force?: boolean;
      onComplete?: () => void;
    },
  ): void => {
    if (typeof window === 'undefined') return;

    const navOffset = options?.offset ?? (typeof target === 'number' ? 0 : -84);
    const targetY = resolveTargetY(target, navOffset);
    if (targetY === null) return;

    const isImmediate = isReducedMotion.value || Boolean(options?.immediate);

    if (isImmediate) {
      window.scrollTo({ top: targetY, behavior: 'auto' });
      options?.onComplete?.();
      return;
    }

    gsap.killTweensOf(window);
    gsap.to(window, {
      duration: options?.duration ?? 0.65,
      ease: 'power3.out',
      scrollTo: {
        y: targetY,
        autoKill: true,
      },
      onComplete: options?.onComplete,
      onInterrupt: options?.onComplete,
    });
  };

  return {
    lenis: lenisRef,
    scrollTo,
    stop: stopGlobalLenis,
    start: startGlobalLenis,
  };
}
