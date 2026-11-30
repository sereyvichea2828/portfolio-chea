import { useI18n } from 'vue-i18n';
import { useAssistantStore } from '../stores/assistant.js';

/** Sends a message using the current UI language. */
export function useAssistant() {
  const { t, locale } = useI18n();
  const assistant = useAssistantStore();

  return {
    assistant,
    ask: (text) => assistant.send(text, { t, locale: () => locale.value }),
  };
}
