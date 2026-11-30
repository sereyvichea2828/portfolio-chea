<script setup>
import { ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import ChangeFlash from '../ui/ChangeFlash.vue';
import { useInventoryStore } from '../../stores/inventory.js';
import { useUiStore } from '../../stores/ui.js';

const props = defineProps({ product: { type: Object, required: true } });
const { t } = useI18n();
const inventory = useInventoryStore();
const ui = useUiStore();
const draft = ref(String(props.product.quantity));

// Follow changes made elsewhere, for example by the assistant.
watch(
  () => props.product.quantity,
  (value) => (draft.value = String(value)),
);

function save(event) {
  const text = event.target.value.trim();
  const value = Number(text);

  if (!/^\d{1,6}$/.test(text)) {
    ui.showToast(t('inventory.invalid'), 'error');
  } else if (inventory.correctQuantity(props.product.id, value)) {
    ui.showToast(t('inventory.saved', { name: props.product.name, quantity: value }));
    return;
  }
  draft.value = String(props.product.quantity);
  event.target.value = draft.value;
}

function cancel(event) {
  event.target.value = draft.value;
  event.target.blur();
}
</script>

<template>
  <span class="relative inline-block">
    <ChangeFlash :product-id="product.id" />
    <input
      :value="draft"
      type="text"
      inputmode="numeric"
      class="sp-field relative w-20 !bg-transparent text-right font-semibold tabular-nums"
      :aria-label="$t('inventory.editQuantity', { name: product.name })"
      @change="save"
      @keydown.enter="$event.target.blur()"
      @keydown.esc="cancel"
      @focus="$event.target.select()"
    />
  </span>
</template>
