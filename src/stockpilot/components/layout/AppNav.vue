<script setup>
import { Boxes, ClipboardList, LayoutDashboard, Truck } from 'lucide-vue-next';
import { useInventoryStore } from '../../stores/inventory.js';

const inventory = useInventoryStore();

const LINKS = [
  { to: '/stockpilot', key: 'dashboard', icon: LayoutDashboard },
  { to: '/stockpilot/inventory', key: 'inventory', icon: Boxes },
  { to: '/stockpilot/suppliers', key: 'suppliers', icon: Truck },
  { to: '/stockpilot/reorder', key: 'reorder', icon: ClipboardList },
];
</script>

<template>
  <nav :aria-label="$t('nav.label')">
    <ul class="grid grid-cols-4 gap-1 md:flex md:justify-center">
      <li v-for="link in LINKS" :key="link.key">
        <RouterLink
          :to="link.to"
          class="relative flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg px-2 text-[11px] font-semibold text-sp-muted transition-colors hover:bg-sp-surface-muted hover:text-sp-ink md:flex-row md:gap-2 md:px-3 md:text-sm"
          exact-active-class="bg-sp-primary-soft !text-sp-primary"
        >
          <component :is="link.icon" class="size-4" aria-hidden="true" />
          {{ $t(`nav.${link.key}`) }}
          <span
            v-if="link.key === 'reorder' && inventory.draftOrders.length"
            class="absolute top-0.5 right-1 rounded-full bg-sp-low-soft px-1.5 text-[10px] font-bold text-sp-low md:static"
          >
            {{ inventory.draftOrders.length }}
          </span>
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
