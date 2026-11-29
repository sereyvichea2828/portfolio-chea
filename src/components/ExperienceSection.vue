<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { EXPERIENCES, ENGINEERING_HIGHLIGHTS } from '@/data/portfolioData';
import type { ExperienceCertificate } from '@/types/portfolio';
import { useGsapScrollTrigger } from '@/composables/useGsapScrollTrigger';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useModalState } from '@/composables/useModalState';
import { useCertificateModal } from '@/composables/useCertificateModal';
import { useMotionSystem } from '@/composables/useMotionSystem';
import { useLocale } from '@/composables/useLocale';
import {
  Calendar,
  Check,
  FileText,
  ExternalLink,
  Eye,
  Download,
  Globe,
  X,
  Maximize2,
  Minimize2,
  Briefcase,
  Award,
  Shield,
  Zap,
  Server,
} from 'lucide-vue-next';

const sectionRef = ref<HTMLElement | null>(null);
const { isReducedMotion } = useReducedMotion();
const { animateModalEnter, animateModalLeave } = useMotionSystem();
const { registerModal } = useModalState();
const { isKhmer, pick } = useLocale();

const {
  isCertificateModalOpen: isModalOpen,
  selectedCertificate: selectedCert,
  openCertificate,
  closeCertificate,
} = useCertificateModal();

const isZoomed = ref<boolean>(false);
const modalRef = ref<HTMLDivElement | null>(null);
const closeButtonRef = ref<HTMLButtonElement | null>(null);
let lastFocusedElement: HTMLElement | null = null;

const getHighlightIcon = (icon: string) => {
  switch (icon) {
    case 'Shield':
      return Shield;
    case 'Zap':
      return Zap;
    case 'Server':
      return Server;
    default:
      return Check;
  }
};

const onModalEnter = (el: Element, done: () => void): void => {
  const backdrop = el as HTMLElement;
  const card = backdrop.querySelector<HTMLElement>('.modal-card');
  animateModalEnter({ backdrop, card }, done);
};

const onModalLeave = (el: Element, done: () => void): void => {
  const backdrop = el as HTMLElement;
  const card = backdrop.querySelector<HTMLElement>('.modal-card');
  animateModalLeave({ backdrop, card }, done);
};

const route = useRoute();
watch(
  () => route?.path,
  (newPath, oldPath) => {
    if (newPath !== oldPath && isModalOpen.value) {
      closeCertificate();
    }
  },
);

const failedImages = ref<Set<string>>(new Set());

const onImageError = (certId: string): void => {
  failedImages.value.add(certId);
};

const getCertificateImage = (cert?: ExperienceCertificate | null): string | null => {
  if (!cert) return null;
  const url = cert.imageUrl || cert.image;
  if (!url || typeof url !== 'string' || url.trim() === '' || failedImages.value.has(cert.id)) {
    return null;
  }
  return url;
};

const getCertificateVerifyUrl = (cert?: ExperienceCertificate | null): string | null => {
  if (!cert) return null;
  const url = cert.verifyUrl || cert.verificationUrl;
  return url && typeof url === 'string' && url.trim() !== '' ? url : null;
};

const getCertificateLecturerUrl = (cert?: ExperienceCertificate | null): string | null => {
  if (!cert) return null;
  const url = cert.lecturerUrl || cert.lecturerWebsiteUrl;
  return url && typeof url === 'string' && url.trim() !== '' ? url : null;
};

const getCertificatePdfUrl = (cert?: ExperienceCertificate | null): string | null => {
  if (!cert) return null;
  const url = cert.pdfUrl;
  return url && typeof url === 'string' && url.trim() !== '' ? url : null;
};

const getPdfDownloadName = (cert?: ExperienceCertificate | null): string => {
  if (!cert) return 'certificate.pdf';
  if (cert.credentialId) return `certificate-${cert.credentialId}.pdf`;
  return `${cert.id || 'certificate'}.pdf`;
};

const toggleZoom = (): void => {
  isZoomed.value = !isZoomed.value;
};

const openCertificateModal = async (cert: ExperienceCertificate): Promise<void> => {
  lastFocusedElement =
    typeof document !== 'undefined' ? (document.activeElement as HTMLElement) : null;
  isZoomed.value = false;
  openCertificate(cert);
  await nextTick();
  closeButtonRef.value?.focus();
};

const closeCertificateModal = (): void => {
  closeCertificate();
  isZoomed.value = false;
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
};

const handleKeyDown = (e: KeyboardEvent): void => {
  if (!isModalOpen.value) return;

  if (e.key === 'Escape') {
    e.preventDefault();
    closeCertificateModal();
    return;
  }

  if (e.key === 'Tab' && modalRef.value) {
    const focusableEls = modalRef.value.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (focusableEls.length === 0) return;

    const firstEl = focusableEls[0];
    const lastEl = focusableEls[focusableEls.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      }
    } else if (document.activeElement === lastEl) {
      e.preventDefault();
      firstEl.focus();
    }
  }
};

watch(isModalOpen, async (isOpen) => {
  registerModal('certificate-lightbox', isOpen);
  if (isOpen) {
    if (!lastFocusedElement && typeof document !== 'undefined') {
      lastFocusedElement = document.activeElement as HTMLElement;
    }
    await nextTick();
    closeButtonRef.value?.focus();
  }
});

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeyDown);
  }
});

onUnmounted(() => {
  closeCertificate();
  registerModal('certificate-lightbox', false);
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeyDown);
  }
});

useGsapScrollTrigger(sectionRef, ({ tl, container, gsap: g }) => {
  if (isReducedMotion.value) {
    const all = container.querySelectorAll('.experience-header, .experience-entry, .contrast-banner');
    all.forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    const spineProgress = container.querySelector<HTMLElement>('.timeline-spine-progress');
    if (spineProgress) {
      spineProgress.style.transform = 'scaleY(1)';
    }
    return;
  }

  const header = container.querySelector('.experience-header');
  const entries = container.querySelectorAll('.experience-entry');
  const banner = container.querySelector('.contrast-banner');
  const spineProgress = container.querySelector('.timeline-spine-progress');
  const timelineWrap = container.querySelector('.experience-timeline-wrap');

  if (header) {
    tl.fromTo(
      header,
      { y: 16, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.55, clearProps: 'transform,willChange' },
    );
  }
  if (entries.length > 0) {
    tl.fromTo(
      entries,
      { y: 16, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.5,
        stagger: 0.1,
        clearProps: 'transform,willChange',
      },
      '-=0.3',
    );
  }
  if (banner) {
    tl.fromTo(
      banner,
      { y: 16, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.55, clearProps: 'transform,willChange' },
      '-=0.2',
    );
  }

  if (spineProgress && timelineWrap) {
    g.fromTo(
      spineProgress,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timelineWrap,
          start: 'top 74%',
          end: 'bottom 80%',
          scrub: 0.25,
        },
      },
    );
  }
});
</script>

<template>
  <section id="experience" ref="sectionRef" class="py-12 sm:py-20 lg:py-24 relative z-10 scroll-mt-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
      <!-- 1. Section Header -->
      <div class="experience-header max-w-2xl space-y-2.5">
        <p
          class="text-xs sm:text-sm font-semibold text-primary"
          :class="isKhmer ? '' : 'uppercase tracking-wider'"
        >
          {{ isKhmer ? 'បទពិសោធន៍ និងវិញ្ញាបនបត្រ' : 'EXPERIENCE & CREDENTIALS' }}
        </p>
        <h2
          class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-heading"
          :class="isKhmer ? 'leading-snug' : 'leading-tight'"
        >
          {{ isKhmer ? 'ដំណើរសិក្សា និងស្នាដៃបច្ចេកទេស' : 'Engineering Path & Verified Credentials' }}
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          {{
            isKhmer
              ? 'ការរៀនសូត្រជាក់ស្តែង ការបង្កើតប្រព័ន្ធប្រើប្រាស់ពិត និងវិញ្ញាបនបត្រផ្លូវការផ្នែក DevOps និងការគ្រប់គ្រង Server។'
              : 'Hands-on software engineering milestones alongside verified DevOps and server infrastructure training.'
          }}
        </p>
      </div>

      <!-- 2. Vertical Chronological Timeline (Full-width cards on phones, timeline spine on tablet/desktop) -->
      <div class="experience-timeline-wrap relative space-y-6 sm:space-y-10">
        <div
          class="hidden sm:block absolute left-5 top-6 bottom-6 w-0.5 -translate-x-1/2 bg-primary/25 pointer-events-none"
          aria-hidden="true"
        >
          <div class="timeline-spine-progress w-full h-full bg-primary" />
        </div>

        <article
          v-for="exp in EXPERIENCES"
          :key="exp.id"
          class="experience-entry relative pl-0 sm:pl-14"
        >
          <!-- Milestone Icon Badge (Desktop/Tablet on spine) -->
          <div
            class="hidden sm:flex absolute left-5 -translate-x-1/2 top-6 z-10 w-8 h-8 rounded-lg items-center justify-center border shadow-2xs"
            :class="
              exp.isCurrent
                ? 'bg-primary text-white border-primary'
                : 'bg-white text-primary border-slate-200'
            "
            aria-hidden="true"
          >
            <Briefcase v-if="exp.isCurrent" class="w-4 h-4" />
            <Award v-else class="w-4 h-4" />
          </div>

          <div class="studio-card p-5 sm:p-7 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-100">
              <div class="flex flex-wrap items-center gap-2.5">
                <!-- Mobile inline milestone badge -->
                <div
                  class="sm:hidden w-8 h-8 rounded-lg flex items-center justify-center border"
                  :class="
                    exp.isCurrent
                      ? 'bg-primary text-white border-primary'
                      : 'bg-slate-50 text-primary border-slate-200'
                  "
                  aria-hidden="true"
                >
                  <Briefcase v-if="exp.isCurrent" class="w-4 h-4" />
                  <Award v-else class="w-4 h-4" />
                </div>
                <span
                  v-if="exp.eraBadge"
                  class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold"
                  :class="
                    exp.isCurrent
                      ? 'bg-primary/10 text-primary border border-primary/20'
                      : 'bg-slate-100 text-slate-700 border border-slate-200'
                  "
                >
                  {{ pick(exp.eraBadge) }}
                </span>

                <span class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700">
                  <Calendar class="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>{{ pick(exp.period) }}</span>
                </span>
              </div>
            </div>

            <div class="space-y-1">
              <h3 class="text-lg sm:text-xl font-bold text-slate-900 font-heading leading-snug">
                {{ pick(exp.role) }}
              </h3>
              <div v-if="exp.company || exp.subtitle" class="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <span v-if="exp.company" class="font-medium text-slate-600">{{ exp.company }}</span>
                <span v-if="exp.company && exp.subtitle" class="text-slate-300" aria-hidden="true">/</span>
                <span v-if="exp.subtitle" class="font-semibold text-primary">{{ exp.subtitle }}</span>
              </div>
            </div>

            <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
              {{ pick(exp.description) }}
            </p>

            <div v-if="exp.achievements && exp.achievements.length > 0" class="space-y-2 pt-1">
              <div
                v-for="(achieve, idx) in exp.achievements"
                :key="idx"
                class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
              >
                <Check class="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <span>{{ pick(achieve) }}</span>
              </div>
            </div>

            <!-- Certificate Presentation Card -->
            <div v-if="exp.certificate" class="mt-4 pt-4 border-t border-slate-100 space-y-3">
              <div class="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span class="inline-flex items-center gap-1.5">
                  <FileText class="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>{{ isKhmer ? 'វិញ្ញាបនបត្របញ្ជាក់សមត្ថភាព' : 'Verified Certificate' }}</span>
                </span>
                <span v-if="exp.certificate.issueDate" class="text-slate-400 font-normal">
                  {{ pick(exp.certificate.issueDate) }}
                </span>
              </div>

              <div
                class="rounded-xl border border-slate-200 bg-slate-50/50 hover:border-primary/40 transition-colors overflow-hidden cursor-pointer group/cert"
                role="button"
                tabindex="0"
                :aria-label="
                  isKhmer
                    ? `បើកមើលវិញ្ញាបនបត្រ ${exp.certificate.title}`
                    : `Inspect certificate ${exp.certificate.title}`
                "
                @click="openCertificateModal(exp.certificate)"
                @keydown.enter="openCertificateModal(exp.certificate)"
                @keydown.space.prevent="openCertificateModal(exp.certificate)"
              >
                <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 p-4 items-center">
                  <div
                    class="sm:col-span-5 md:col-span-4 aspect-4/3 w-full rounded-lg border border-slate-200 bg-white flex items-center justify-center overflow-hidden relative"
                  >
                    <img
                      v-if="getCertificateImage(exp.certificate)"
                      :src="getCertificateImage(exp.certificate)!"
                      :alt="exp.certificate.title"
                      class="w-full h-full object-contain p-1 transition-transform duration-300 group-hover/cert:scale-105"
                      loading="lazy"
                      @error="onImageError(exp.certificate.id)"
                    />
                  </div>

                  <div class="sm:col-span-7 md:col-span-8 flex flex-col justify-between space-y-3">
                    <div class="space-y-1">
                      <h4 class="text-base font-bold text-slate-900 font-heading group-hover/cert:text-primary transition-colors">
                        {{ exp.certificate.title }}
                      </h4>
                      <p class="text-xs sm:text-sm text-slate-600">
                        {{ isKhmer ? 'ចេញដោយ៖' : 'Issued by:' }} {{ exp.certificate.issuer }}
                      </p>
                      <p v-if="exp.certificate.credentialId" class="text-xs font-mono text-slate-500">
                        {{ isKhmer ? 'លេខសម្គាល់៖' : 'Credential ID:' }} {{ exp.certificate.credentialId }}
                      </p>
                    </div>

                    <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                      <button
                        type="button"
                        class="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-primary text-white text-xs font-semibold transition-colors min-h-11 cursor-pointer"
                        @click.stop="openCertificateModal(exp.certificate)"
                      >
                        <Eye class="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{{ isKhmer ? 'មើលវិញ្ញាបនបត្រ' : 'View Certificate' }}</span>
                      </button>

                      <a
                        v-if="getCertificatePdfUrl(exp.certificate)"
                        :href="getCertificatePdfUrl(exp.certificate)!"
                        :download="getPdfDownloadName(exp.certificate)"
                        class="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold transition-colors min-h-11"
                        @click.stop
                      >
                        <Download class="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                        <span>{{ isKhmer ? 'ទាញយក PDF' : 'Download PDF' }}</span>
                      </a>

                      <a
                        v-if="getCertificateLecturerUrl(exp.certificate)"
                        :href="getCertificateLecturerUrl(exp.certificate)!"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center justify-center sm:justify-start gap-1 text-xs text-primary hover:underline font-semibold px-2 py-2 min-h-11"
                        @click.stop
                      >
                        <Globe class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{{ isKhmer ? 'គេហទំព័រ TFDevs' : 'TFDevs Website' }}</span>
                        <ExternalLink class="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Technology Tags -->
            <div v-if="exp.technologies?.length" class="flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-100">
              <span
                v-for="tech in exp.technologies"
                :key="tech"
                class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </article>
      </div>

      <!-- 3. High-Contrast Pine-Teal Engineering Strip (Inspired directly by Image 5's deep contrast banner) -->
      <div
        class="contrast-banner rounded-3xl bg-primary-dark text-white p-6 sm:p-10 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div class="space-y-2 max-w-xl">
          <h3
            class="text-xl sm:text-2xl font-extrabold text-white font-heading"
            :class="isKhmer ? 'leading-snug' : 'leading-tight'"
          >
            {{ isKhmer ? 'ស្តង់ដារបច្ចេកទេសលើគ្រប់គម្រោង' : 'Built With Production Standards' }}
          </h3>
          <p class="text-xs sm:text-sm text-white/80 leading-relaxed">
            {{
              isKhmer
                ? 'រាល់ប្រព័ន្ធដែលខ្ញុំសាងសង់ផ្តោតសំខាន់លើល្បឿន សុវត្ថិភាព និងភាពងាយស្រួលក្នុងការថែទាំបន្ត។'
                : 'Every project focuses on clean structure, secure defaults, fast load speed, and stable hosting.'
            }}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 shrink-0">
          <div
            v-for="(item, idx) in ENGINEERING_HIGHLIGHTS"
            :key="idx"
            class="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15"
          >
            <component :is="getHighlightIcon(item.icon)" class="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            <span class="text-xs font-semibold text-white leading-snug">{{ pick(item.label) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Accessible Certificate Lightbox Modal -->
    <Teleport to="body">
      <Transition :css="false" @enter="onModalEnter" @leave="onModalLeave">
        <div
          v-if="isModalOpen && selectedCert"
          data-lenis-prevent
          class="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-900/60 backdrop-blur-xs overflow-hidden"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="`cert-modal-title-${selectedCert.id}`"
          @click.self="closeCertificateModal"
        >
          <div
            ref="modalRef"
            data-lenis-prevent
            class="relative w-full max-w-5xl h-[92vh] max-h-[92vh] bg-white border border-slate-200 rounded-2xl shadow-xl flex flex-col overflow-hidden text-left my-auto modal-card"
          >
            <div class="px-5 py-3 border-b border-slate-200 bg-white flex items-center justify-between gap-3 shrink-0">
              <div class="space-y-0.5 min-w-0 pr-2">
                <div class="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span v-if="selectedCert.category" class="font-semibold text-primary">
                    {{ selectedCert.category }}
                  </span>
                  <span v-if="selectedCert.issueDate">/ {{ pick(selectedCert.issueDate) }}</span>
                  <span v-if="selectedCert.credentialId" class="font-mono text-slate-700">
                    / ID: {{ selectedCert.credentialId }}
                  </span>
                </div>
                <h3
                  :id="`cert-modal-title-${selectedCert.id}`"
                  class="text-sm sm:text-base font-bold text-slate-900 font-heading leading-snug truncate"
                >
                  {{ selectedCert.title }} — {{ selectedCert.issuer }}
                </h3>
              </div>

              <button
                ref="closeButtonRef"
                type="button"
                class="w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors shrink-0"
                :aria-label="isKhmer ? 'បិទផ្ទាំង' : 'Close dialog'"
                @click="closeCertificateModal"
              >
                <X class="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div
              data-lenis-prevent
              class="flex-1 min-h-0 p-3 sm:p-5 bg-slate-100 flex items-center justify-center"
              :class="isZoomed ? 'overflow-auto' : 'overflow-hidden'"
            >
              <img
                v-if="getCertificateImage(selectedCert)"
                :src="getCertificateImage(selectedCert)!"
                :alt="selectedCert.title"
                class="max-w-full max-h-full object-contain rounded-lg border border-slate-200 shadow-xs bg-white transition-transform duration-200 select-none"
                :class="{ 'scale-125 cursor-zoom-out': isZoomed, 'cursor-zoom-in': !isZoomed }"
                @click="toggleZoom"
              />
            </div>

            <div class="px-5 py-3 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2.5 shrink-0">
              <div class="flex items-center gap-2">
                <a
                  v-if="getCertificateLecturerUrl(selectedCert)"
                  :href="getCertificateLecturerUrl(selectedCert)!"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-studio-outline text-xs py-2 px-3.5"
                >
                  <Globe class="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>{{ isKhmer ? 'គេហទំព័រ TFDevs' : 'TFDevs Website' }}</span>
                  <ExternalLink class="w-3 h-3 text-slate-400" aria-hidden="true" />
                </a>
                <a
                  v-if="getCertificateVerifyUrl(selectedCert)"
                  :href="getCertificateVerifyUrl(selectedCert)!"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-studio-outline text-xs py-2 px-3.5"
                >
                  <span>{{ isKhmer ? 'ផ្ទៀងផ្ទាត់ផ្លូវការ' : 'Verify Online' }}</span>
                  <ExternalLink class="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                </a>
              </div>

              <div class="flex items-center gap-2">
                <a
                  v-if="getCertificatePdfUrl(selectedCert)"
                  :href="getCertificatePdfUrl(selectedCert)!"
                  :download="getPdfDownloadName(selectedCert)"
                  class="btn-studio-outline text-xs py-2 px-3.5"
                >
                  <Download class="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  <span>{{ isKhmer ? 'ទាញយក PDF' : 'Download PDF' }}</span>
                </a>
                <button
                  v-if="getCertificateImage(selectedCert)"
                  type="button"
                  class="btn-studio-outline text-xs py-2 px-3.5"
                  @click="toggleZoom"
                >
                  <component :is="isZoomed ? Minimize2 : Maximize2" class="w-3.5 h-3.5 text-slate-500" />
                  <span>{{ isZoomed ? (isKhmer ? 'បង្រួម' : 'Reset') : (isKhmer ? 'ពង្រីក' : 'Zoom') }}</span>
                </button>
                <button
                  type="button"
                  class="btn-studio-ink text-xs py-2 px-5"
                  @click="closeCertificateModal"
                >
                  {{ isKhmer ? 'បិទផ្ទាំង' : 'Close' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
