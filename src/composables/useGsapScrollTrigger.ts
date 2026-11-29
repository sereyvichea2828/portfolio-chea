import { onMounted, type Ref } from 'vue';
import { gsap } from 'gsap';

export const MOTION_SYSTEM = {
  ease: {
    out: 'power3.out',
    gentle: 'power2.out',
    inOut: 'power2.inOut',
    snappy: 'expo.out',
  },
  duration: {
    micro: 0.2,
    quick: 0.35,
    normal: 0.5,
  },
} as const;

export interface ScrollAnimationConfig {
  start?: string;
  end?: string;
  once?: boolean;
  toggleActions?: string;
  refreshPriority?: number;
}

/**
 * Keeps all scrolled sections immediately sharp, visible, and static without
 * opacity-hiding or transform-scrubbing on scroll (prevents scroll blur and pop-in glitches).
 */
export function useGsapScrollTrigger(
  containerRef: Ref<HTMLElement | null>,
  _setupAnimation?: (ctx: {
    tl: gsap.core.Timeline;
    container: HTMLElement;
    gsap: typeof gsap;
    motion: typeof MOTION_SYSTEM;
    isDesktop: boolean;
  }) => void,
  _config: ScrollAnimationConfig = {},
): void {
  onMounted(() => {
    const container = containerRef.value;
    if (!container) return;

    container.style.opacity = '1';
    container.style.transform = 'none';
  });
}
