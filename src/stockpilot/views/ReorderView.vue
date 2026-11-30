<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Bot, CircleCheck } from 'lucide-vue-next';
import PageHeader from '../components/ui/PageHeader.vue';
import BaseCard from '../components/ui/BaseCard.vue';
import PurchaseOrderCard from '../components/reorder/PurchaseOrderCard.vue';
import { useInventoryStore } from '../stores/inventory.js';
import { formatDate, formatMoney } from '../utils/format.js';

const { locale } = useI18n();
const inventory = useInventoryStore();
const grandTotal = computed(() => inventory.draftOrders.reduce((sum, order) => sum + order.total, 0));
const draftedAt = computed(() => inventory.draftedByAssistantAt?.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
</script>

<template>
  <div>
    <PageHeader :title="$t('reorder.title')" :subtitle="$t('reorder.intro')">
      <p v-if="inventory.draftOrders.length" class="text-sm">{{ $t('reorder.grandTotal') }}: <strong class="tabular-nums">{{ formatMoney(grandTotal) }}</strong></p>
    </PageHeader>

    <p v-if="draftedAt && inventory.draftOrders.length" class="mb-4 flex items-center gap-2 rounded-lg bg-sp-primary-soft p-3 text-sm">
      <Bot class="size-4 shrink-0 text-sp-primary" aria-hidden="true" />
      {{ $t('reorder.byAssistant', { time: draftedAt }) }}
    </p>

    <p v-if="!inventory.draftOrders.length" class="sp-card p-8 text-center text-sm text-sp-muted">{{ $t('reorder.empty') }}</p>
    <div v-else class="grid items-start gap-4 @4xl:grid-cols-2">
      <PurchaseOrderCard v-for="order in inventory.draftOrders" :key="order.supplierId" :order="order" />
    </div>

    <BaseCard v-if="inventory.approvedOrders.length" class="mt-4" :title="$t('reorder.approvedTitle')">
      <ul class="space-y-2">
        <li v-for="order in inventory.approvedOrders" :key="order.id" class="flex items-start gap-2 text-sm">
          <CircleCheck class="mt-0.5 size-4 shrink-0 text-sp-ok" aria-hidden="true" />
          {{ $t('reorder.approvedLine', { id: order.id, supplier: inventory.supplierById(order.supplierId).name, total: formatMoney(order.total), date: formatDate(order.expectedDate, locale) }) }}
        </li>
      </ul>
    </BaseCard>
  </div>
</template>
