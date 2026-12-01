import { ref } from 'vue';
import { defineStore } from 'pinia';
import { readPreference, writePreference } from '../utils/preferences.js';

export const useUiStore = defineStore('sp-ui', () => {
  /** Desktop side panel and mobile bottom sheet are remembered separately. */
  const panelOpen = ref(readPreference('panel') !== 'closed');
  const sheetOpen = ref(false);
  const toasts = ref([]);
  let nextToastId = 1;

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

  return { panelOpen, sheetOpen, toasts, setPanelOpen, showToast, dismissToast };
});
