<script setup lang="ts">
import { ref, reactive, watch, onMounted } from 'vue';
import { CONTACT_INFO } from '@/data/portfolioData';
import type { ContactFormData, ContactFormErrors } from '@/types/portfolio';
import { useGsapScrollTrigger } from '@/composables/useGsapScrollTrigger';
import { useReducedMotion } from '@/composables/useReducedMotion';
import { useMotionSystem } from '@/composables/useMotionSystem';
import { useLocale } from '@/composables/useLocale';
import { ArrowUpRight, Send, Mail, MapPin } from 'lucide-vue-next';

const sectionRef = ref<HTMLElement | null>(null);
const submitBtnRef = ref<HTMLButtonElement | null>(null);
const { isReducedMotion } = useReducedMotion();
const { registerMagnetic } = useMotionSystem();
const { isKhmer, locale, pick } = useLocale();

onMounted(() => {
  registerMagnetic(submitBtnRef, { strength: 0.18 });
});

useGsapScrollTrigger(sectionRef, ({ tl, container }) => {
  if (isReducedMotion.value) {
    const all = container.querySelectorAll('.contact-header, .contact-content');
    all.forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    return;
  }

  const header = container.querySelector('.contact-header');
  const content = container.querySelector('.contact-content');

  if (header) {
    tl.fromTo(
      header,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform,willChange' },
    );
  }
  if (content) {
    tl.fromTo(
      content,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform,willChange' },
      '-=0.3',
    );
  }
});

const formState = reactive<ContactFormData>({
  name: '',
  email: '',
  projectType: pick(CONTACT_INFO.projectTypes[0]),
  message: '',
});

watch(locale, () => {
  formState.projectType = pick(CONTACT_INFO.projectTypes[0]);
  errors.name = undefined;
  errors.email = undefined;
  errors.message = undefined;
});

const errors = reactive<ContactFormErrors>({});
const isDraftPrepared = ref<boolean>(false);

const validateForm = (): boolean => {
  errors.name = undefined;
  errors.email = undefined;
  errors.projectType = undefined;
  errors.message = undefined;

  let isValid = true;

  if (!formState.name.trim()) {
    errors.name = isKhmer.value ? 'សូមបញ្ចូលឈ្មោះរបស់លោកអ្នក។' : 'Please enter your name.';
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formState.email.trim()) {
    errors.email = isKhmer.value
      ? 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលរបស់លោកអ្នក។'
      : 'Please enter your email address.';
    isValid = false;
  } else if (!emailRegex.test(formState.email.trim())) {
    errors.email = isKhmer.value
      ? 'សូមបញ្ចូលទម្រង់អ៊ីមែលឱ្យបានត្រឹមត្រូវ។'
      : 'Please provide a valid email address.';
    isValid = false;
  }

  if (!formState.message.trim() || formState.message.trim().length < 10) {
    errors.message = isKhmer.value
      ? 'សូមសរសេរសារយ៉ាងតិច ១០ តួអក្សរ។'
      : 'Please enter at least 10 characters.';
    isValid = false;
  }

  return isValid;
};

const handleSubmit = (): void => {
  if (!validateForm()) return;

  const targetEmail = CONTACT_INFO.email;
  const subject = encodeURIComponent(
    `[${formState.projectType}] ${isKhmer.value ? 'សំណើគម្រោងពី' : 'Project inquiry from'} ${formState.name.trim()}`,
  );
  const body = encodeURIComponent(
    `${isKhmer.value ? 'ឈ្មោះ' : 'Name'}: ${formState.name.trim()}\n` +
      `${isKhmer.value ? 'អ៊ីមែល' : 'Email'}: ${formState.email.trim()}\n` +
      `${isKhmer.value ? 'ប្រភេទគម្រោង' : 'Project Type'}: ${formState.projectType}\n\n` +
      `${isKhmer.value ? 'សារ' : 'Message'}:\n${formState.message.trim()}`,
  );

  const mailtoUrl = `mailto:${targetEmail}?subject=${subject}&body=${body}`;

  if (typeof window !== 'undefined') {
    window.location.href = mailtoUrl;
    isDraftPrepared.value = true;
  }
};
</script>

<template>
  <section id="contact" ref="sectionRef" class="py-12 sm:py-20 lg:py-24 relative z-10 scroll-mt-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
      <!-- Header -->
      <div class="contact-header max-w-2xl space-y-2.5">
        <p
          class="text-xs sm:text-sm font-semibold text-primary"
          :class="isKhmer ? '' : 'uppercase tracking-wider'"
        >
          {{ pick(CONTACT_INFO.eyebrow) }}
        </p>
        <h2
          class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-heading"
          :class="isKhmer ? 'leading-snug' : 'leading-tight'"
        >
          {{ pick(CONTACT_INFO.headline) }}
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          {{ pick(CONTACT_INFO.supportingText) }}
        </p>
      </div>

      <!-- Two-Column Studio Contact Layout -->
      <div class="contact-content grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Left Info Cards -->
        <div class="lg:col-span-5 space-y-5">
          <div class="studio-card p-6 space-y-5">
            <div class="flex items-start gap-3.5">
              <div class="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Mail class="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <div class="min-w-0">
                <p class="text-xs font-semibold text-slate-500">
                  {{ isKhmer ? 'អ៊ីមែលផ្ទាល់' : 'Direct Email' }}
                </p>
                <a
                  :href="'mailto:' + CONTACT_INFO.email"
                  class="text-sm sm:text-base font-bold text-slate-900 hover:text-primary transition-colors break-all"
                >
                  {{ CONTACT_INFO.email }}
                </a>
              </div>
            </div>

            <div class="flex items-start gap-3.5 pt-4 border-t border-slate-100">
              <div class="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MapPin class="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <div>
                <p class="text-xs font-semibold text-slate-500">
                  {{ isKhmer ? 'ទីតាំងបច្ចុប្បន្ន' : 'Location' }}
                </p>
                <p class="text-sm sm:text-base font-bold text-slate-900">
                  {{ pick(CONTACT_INFO.location) }}
                </p>
              </div>
            </div>

            <div class="pt-4 border-t border-slate-100 space-y-3">
              <p class="text-xs font-semibold text-slate-500">
                {{ isKhmer ? 'បណ្តាញទំនាក់ទំនងផ្សេងៗ' : 'Connect Online' }}
              </p>
              <div class="flex flex-wrap gap-2">
                <a
                  v-for="social in CONTACT_INFO.socials"
                  :key="social.name"
                  :href="social.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white text-xs font-semibold transition-colors min-h-10"
                >
                  <span>{{ social.name }}</span>
                  <ArrowUpRight class="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Clean Elevated Form Card -->
        <div class="lg:col-span-7">
          <form class="studio-card p-6 sm:p-8 space-y-5" @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="contact-name" class="block text-xs font-semibold text-slate-900 mb-1.5">
                  {{ isKhmer ? 'ឈ្មោះរបស់លោកអ្នក' : 'Your Name' }}
                  <span class="text-rose-500">*</span>
                </label>
                <input
                  id="contact-name"
                  v-model="formState.name"
                  type="text"
                  :placeholder="isKhmer ? 'ឧ. សុខ ចិន្តា' : 'e.g. Sok Chenda'"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:outline-none focus:border-primary transition-colors min-h-11"
                  :class="[errors.name ? 'border-rose-400' : 'border-slate-200']"
                  :aria-invalid="Boolean(errors.name)"
                  :aria-describedby="errors.name ? 'contact-name-error' : undefined"
                />
                <p v-if="errors.name" id="contact-name-error" class="text-xs text-rose-500 mt-1" role="alert">
                  {{ errors.name }}
                </p>
              </div>

              <div>
                <label for="contact-email" class="block text-xs font-semibold text-slate-900 mb-1.5">
                  {{ isKhmer ? 'អាសយដ្ឋានអ៊ីមែល' : 'Email Address' }}
                  <span class="text-rose-500">*</span>
                </label>
                <input
                  id="contact-email"
                  v-model="formState.email"
                  type="email"
                  placeholder="name@example.com"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:outline-none focus:border-primary transition-colors min-h-11"
                  :class="[errors.email ? 'border-rose-400' : 'border-slate-200']"
                  :aria-invalid="Boolean(errors.email)"
                  :aria-describedby="errors.email ? 'contact-email-error' : undefined"
                />
                <p v-if="errors.email" id="contact-email-error" class="text-xs text-rose-500 mt-1" role="alert">
                  {{ errors.email }}
                </p>
              </div>
            </div>

            <div>
              <label for="contact-project-type" class="block text-xs font-semibold text-slate-900 mb-1.5">
                {{ isKhmer ? 'ប្រភេទការងារ ឬគម្រោង' : 'Project Type' }}
              </label>
              <select
                id="contact-project-type"
                v-model="formState.projectType"
                class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-primary transition-colors min-h-11 cursor-pointer"
              >
                <option v-for="(type, idx) in CONTACT_INFO.projectTypes" :key="idx" :value="pick(type)">
                  {{ pick(type) }}
                </option>
              </select>
            </div>

            <div>
              <label for="contact-message" class="block text-xs font-semibold text-slate-900 mb-1.5">
                {{ isKhmer ? 'ព័ត៌មានលម្អិត' : 'Message' }}
                <span class="text-rose-500">*</span>
              </label>
              <textarea
                id="contact-message"
                v-model="formState.message"
                rows="4"
                :placeholder="
                  isKhmer
                    ? 'សូមរៀបរាប់ពីតម្រូវការ មុខងារដែលចង់បាន ឬពេលវេលាគម្រោង...'
                    : 'Share your project goals, features needed, or timeline...'
                "
                class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border text-slate-900 placeholder-slate-400 text-sm focus:bg-white focus:outline-none focus:border-primary transition-colors resize-y min-h-28"
                :class="[errors.message ? 'border-rose-400' : 'border-slate-200']"
                :aria-invalid="Boolean(errors.message)"
                :aria-describedby="errors.message ? 'contact-message-error' : undefined"
              />
              <p v-if="errors.message" id="contact-message-error" class="text-xs text-rose-500 mt-1" role="alert">
                {{ errors.message }}
              </p>
            </div>

            <div class="pt-1 space-y-3">
              <button ref="submitBtnRef" type="submit" class="btn-studio-ink w-full sm:w-auto justify-center">
                <Send class="w-4 h-4" aria-hidden="true" />
                <span>{{ isKhmer ? 'បើកកម្មវិធីអ៊ីមែលដើម្បីផ្ញើ' : 'Send via Email Client' }}</span>
              </button>

              <p class="text-xs text-slate-500 leading-relaxed">
                {{
                  isKhmer
                    ? `ការចុចប៊ូតុងខាងលើនឹងបើកកម្មវិធីអ៊ីមែលរបស់លោកអ្នកទៅកាន់ ${CONTACT_INFO.email} ដោយផ្ទាល់។`
                    : `Clicking send opens your default email app addressed directly to ${CONTACT_INFO.email}.`
                }}
              </p>

              <div
                v-if="isDraftPrepared"
                class="p-3.5 rounded-xl bg-primary/10 border border-primary/20 text-xs text-slate-800 leading-relaxed"
                role="status"
              >
                {{
                  isKhmer
                    ? 'បានបើកកម្មវិធីអ៊ីមែលរួចរាល់! ប្រសិនបើមិនដំណើរការ សូមផ្ញើផ្ទាល់ទៅ៖ '
                    : 'Email draft opened! If your mail client did not launch, email directly at '
                }}
                <a :href="'mailto:' + CONTACT_INFO.email" class="font-bold text-primary underline">
                  {{ CONTACT_INFO.email }}
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
