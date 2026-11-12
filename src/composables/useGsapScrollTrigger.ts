import { onMounted, onUnmounted, type Ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomEase } from 'gsap/CustomEase'
import { Flip } from 'gsap/Flip'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, CustomEase, Flip, ScrollToPlugin)

// Register calibrated editorial easing curves once
const EDITORIAL_EASE = CustomEase.create('editorialOut', '0.22, 1, 0.36, 1')
const SUCCESSION_EASE = CustomEase.create('canvaSuccession', '0.16, 1, 0.3, 1')

export const MOTION_SYSTEM = {
  ease: {
    out: EDITORIAL_EASE,
    succession: SUCCESSION_EASE,
    gentle: 'power2.out',
    inOut: 'power2.inOut',
    snappy: 'expo.out',
  },
  duration: {
    micro: 0.25,
    quick: 0.45,
    normal: 0.65,
    smooth: 0.75,
  },
  stagger: {
    tight: 0.05,
    normal: 0.08,
    relaxed: 0.1,
  },
  distance: {
    sm: 10,
    md: 16,
    lg: 24,
  },
} as const

export interface ScrollAnimationConfig {
  start?: string
  end?: string
  once?: boolean
  toggleActions?: string
  refreshPriority?: number
}

export function useGsapScrollTrigger(
  containerRef: Ref<HTMLElement | null>,
  setupAnimation: (ctx: {
    tl: gsap.core.Timeline
    container: HTMLElement
    gsap: typeof gsap
    ScrollTrigger: typeof ScrollTrigger
    motion: typeof MOTION_SYSTEM
    isDesktop: boolean
  }) => void,
  config: ScrollAnimationConfig = {},
): void {
  let mm: gsap.MatchMedia | null = null

  onMounted(() => {
    if (typeof window === 'undefined') return

    const container = containerRef.value
    if (!container) return

    // Official GSAP matchMedia() pattern: Scopes selectors to container, handles responsive
    // breakpoints and prefers-reduced-motion automatically, and reverts cleanly on unmount.
    mm = gsap.matchMedia()

    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {}

        if (reduceMotion) {
          gsap.set(container, { autoAlpha: 1, clearProps: 'transform' })
          const animatedEls = gsap.utils.toArray<HTMLElement>('*', container)
          if (animatedEls.length > 0) {
            gsap.set(animatedEls, { autoAlpha: 1, clearProps: 'transform,filter,willChange' })
          }
          return
        }

        const tl = gsap.timeline({
          defaults: {
            ease: MOTION_SYSTEM.ease.out,
            duration: MOTION_SYSTEM.duration.normal,
          },
          scrollTrigger: {
            trigger: container,
            start: config.start ?? 'top 85%',
            end: config.end,
            once: config.once ?? true,
            toggleActions: config.toggleActions ?? 'play none none none',
            refreshPriority: config.refreshPriority,
          },
        })

        setupAnimation({
          tl,
          container,
          gsap,
          ScrollTrigger,
          motion: MOTION_SYSTEM,
          isDesktop: Boolean(isDesktop),
        })
      },
      container,
    )

    // Recalculate ScrollTrigger start/end coordinates after DOM & Khmer web fonts settle
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh()
      })
    }
  })

  onUnmounted(() => {
    if (mm) {
      mm.revert()
      mm = null
    }
  })
}
