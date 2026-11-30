import { useI18n } from 'vue-i18n';
import { useAssistantStore } from '../stores/assistant.js';
import { useInventoryStore } from '../stores/inventory.js';
import { useUiStore } from '../stores/ui.js';

export function useResetDemo() {
  const { t } = useI18n();
  const inventory = useInventoryStore();
  const assistant = useAssistantStore();
  const ui = useUiStore();

  return () => {
    assistant.reset();
    inventory.reset();
    ui.showToast(t('app.resetDone'));
  };
}
