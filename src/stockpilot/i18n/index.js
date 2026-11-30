import { createI18n } from 'vue-i18n';
import en from './en.js';
import km from './km.js';

export const LOCALES = ['en', 'km'];

export function createAppI18n(locale = 'en') {
  return createI18n({ legacy: false, locale, fallbackLocale: 'en', messages: { en, km } });
}
