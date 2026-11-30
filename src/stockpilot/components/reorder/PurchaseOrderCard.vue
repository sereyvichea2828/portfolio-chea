<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Check } from 'lucide-vue-next';
import AppButton from '../ui/AppButton.vue';
import BaseCard from '../ui/BaseCard.vue';
import LeadTime from '../suppliers/LeadTime.vue';
import { useInventoryStore } from '../../stores/inventory.js';
import { useUiStore } from '../../stores/ui.js';
import { formatMoney } from '../../utils/format.js';

const props = defineProps({ order: { type: Object, required: true } });
const { t } = useI18n();
const inventory = useInventoryStore();
const ui = useUiStore();
const supplier = computed(() => inventory.supplierById(props.order.supplierId));

function approve() {
  const approved = inventory.approveOrder(props.order.supplierId);
  if (approved) ui.showToast(t('reorder.toast', { id: approved.id }));
}
</script>

<template>
  <BaseCard class="@container" :title="supplier.name">
    <template #actions>
      <LeadTime class="text-xs text-sp-muted" :days="supplier.leadTimeDays" />
    </template>
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <caption class="sr-only">{{ supplier.name }}</caption>
        <thead>
          <tr class="text-xs text-sp-muted">
            <th scope="col" class="py-1.5 pr-2 text-left font-semibold">{{ $t('reorder.product') }}</th>
            <th scope="col" class="px-2 py-1.5 text-right font-semibold">{{ $t('reorder.quantity') }}</th>
            <th scope="col" class="hidden px-2 py-1.5 text-right font-semibold @md:table-cell">{{ $t('reorder.unitCost') }}</th>
            <th scope="col" class="py-1.5 pl-2 text-right font-semibold">{{ $t('reorder.lineTotal') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="line in order.lines" :key="line.productId" class="border-t border-sp-line">
            <th scope="row" class="py-2 pr-2 text-left font-medium">{{ line.name }}</th>
            <td class="px-2 py-2 text-right tabular-nums">{{ line.quantity }}</td>
            <td class="hidden px-2 py-2 text-right tabular-nums @md:table-cell">{{ formatMoney(line.unitCost) }}</td>
            <td class="py-2 pl-2 text-right tabular-nums">{{ formatMoney(line.total) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-sp-line pt-3">
      <p class="text-sm">{{ $t('reorder.orderTotal') }}: <strong class="tabular-nums">{{ formatMoney(order.total) }}</strong></p>
      <AppButton variant="primary" :aria-label="$t('reorder.approveLabel', { supplier: supplier.name })" @click="approve">
        <Check class="size-4" aria-hidden="true" />
        {{ $t('reorder.approve') }}
      </AppButton>
    </div>
  </BaseCard>
</template>
