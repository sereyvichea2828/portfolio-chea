<script setup>
import { ref, useId } from 'vue';
import { SendHorizontal } from 'lucide-vue-next';
import AppButton from '../ui/AppButton.vue';

const props = defineProps({ busy: { type: Boolean, default: false } });
const emit = defineEmits(['send']);

const draft = ref('');
const input = ref(null);
const inputId = useId();

function submit() {
  if (props.busy || !draft.value.trim()) return;
  emit('send', draft.value);
  draft.value = '';
}

defineExpose({ focus: () => input.value?.focus() });
</script>

<template>
  <form class="flex gap-2 border-t border-sp-line p-3" @submit.prevent="submit">
    <label :for="inputId" class="sr-only">{{ $t('assistant.inputLabel') }}</label>
    <input :id="inputId" ref="input" v-model="draft" class="sp-field min-w-0 flex-1" type="text" maxlength="200" autocomplete="off" :placeholder="$t('assistant.placeholder')" />
    <AppButton type="submit" variant="primary" class="w-11 !px-0" :disabled="busy || !draft.trim()" :aria-label="$t('assistant.send')">
      <SendHorizontal class="size-4" aria-hidden="true" />
    </AppButton>
  </form>
</template>
