import { ref } from 'vue';
import { defineStore } from 'pinia';
import { readPreference, writePreference } from '../utils/preferences.js';

const prefersDark = () => globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;

export const useUiStore = defineStore('sp-ui', () => {
  const theme = ref(readPreference('theme') ?? (prefersDark() ? 'dark' : 'light'));
  /** Desktop side panel and mobile bottom sheet are remembered separately. */
  const panelOpen = ref(readPreference('panel') !== 'closed');
  const sheetOpen = ref(false);
  const toasts = ref([]);
  let nextToastId = 1;

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
    writePreference('theme', theme.value);
  }

  function setPanelOpen(open) {
    panelOpen.value = open;
    writePreference('panel', open ? 'open' : 'closed');
  }

  function dismissToast(id) {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  }

  function showToast(message, type = 'success') {
    const id = nextToastId++;
    // Keep only the newest three, so repeated edits do not cover the page.
    toasts.value = [...toasts.value.slice(-2), { id, message, type }];
    setTimeout(() => dismissToast(id), 4500);
  }

  return { theme, panelOpen, sheetOpen, toasts, toggleTheme, setPanelOpen, showToast, dismissToast };
});
