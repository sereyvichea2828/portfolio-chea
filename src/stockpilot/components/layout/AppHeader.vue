<script setup>
import { useI18n } from 'vue-i18n';
import { ArrowLeft, Languages } from 'lucide-vue-next';
import DtMonogram from '../../../components/DtMonogram.vue';
import AppNav from './AppNav.vue';
import AppButton from '../ui/AppButton.vue';
import { SHOP } from '../../data/shop.js';

const { locale } = useI18n();

function toggleLanguage() {
  locale.value = locale.value === 'en' ? 'km' : 'en';
}
</script>

<template>
  <header class="border-b border-sp-line bg-sp-surface">
    <div class="flex items-center justify-between gap-3 px-4 py-2 sm:px-6">
      <RouterLink to="/stockpilot" class="flex min-w-0 items-center gap-2.5 rounded-lg">
        <DtMonogram />
        <span class="min-w-0">
          <span class="block leading-tight font-bold">StockPilot</span>
          <span class="block truncate text-xs text-sp-muted lg:hidden xl:block">{{ SHOP.name }}</span>
        </span>
      </RouterLink>

      <AppNav class="hidden lg:block" />

      <div class="flex shrink-0 items-center gap-1">
        <RouterLink
          to="/"
          class="inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-semibold !text-sp-ink hover:bg-sp-surface-muted"
          :aria-label="$t('app.back')"
        >
          <ArrowLeft class="size-4" aria-hidden="true" />
          <span class="hidden sm:inline lg:hidden 2xl:inline">{{ $t('app.back') }}</span>
        </RouterLink>
        <AppButton variant="ghost" :aria-label="$t('app.language')" @click="toggleLanguage">
          <Languages class="size-4" aria-hidden="true" />
          <span>{{ $t('app.languageShort') }}</span>
        </AppButton>
      </div>
    </div>
    <AppNav class="border-t border-sp-line px-2 py-1 lg:hidden" />
  </header>
</template>
