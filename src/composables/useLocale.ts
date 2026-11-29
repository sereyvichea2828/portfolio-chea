import { ref, computed } from 'vue';

export type LocaleCode = 'km' | 'en';

export interface LocalizedText {
  km: string;
  en: string;
}

const currentLocale = ref<LocaleCode>('km');

if (typeof document !== 'undefined') {
  document.documentElement.lang = 'km';
}

export function useLocale() {
  const isKhmer = computed<boolean>(() => true);
  const isEnglish = computed<boolean>(() => false);

  const pick = <T>(pair: { km: T; en: T }): T => pair.km;

  return {
    locale: currentLocale,
    isKhmer,
    isEnglish,
    pick,
  };
}
