// Adds vue-i18n the first time StockPilot is opened, so the portfolio never downloads it.
import { watch } from 'vue';
import { LOCALES, createAppI18n } from './index.js';
import { readPreference, writePreference } from '../utils/preferences.js';

const installed = new WeakMap();

export function installI18n(app) {
  let i18n = installed.get(app);
  if (!i18n) {
    const saved = readPreference('locale');
    // Khmer for new visitors, like the portfolio; a visitor's own choice is remembered.
    i18n = createAppI18n(LOCALES.includes(saved) ? saved : 'km');
    watch(i18n.global.locale, (locale) => writePreference('locale', locale));
    app.use(i18n);
    installed.set(app, i18n);
  }
  return i18n;
}
