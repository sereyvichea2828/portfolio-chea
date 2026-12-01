<script setup>
// The StockPilot demo at /stockpilot. It has its own header, language and assistant,
// and is loaded only when someone opens that address.
import { computed, getCurrentInstance, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import AppHeader from './components/layout/AppHeader.vue';
import ToastHost from './components/layout/ToastHost.vue';
import AssistantPanel from './components/agent/AssistantPanel.vue';
import { useMediaQuery } from './composables/useMediaQuery.js';
import { useUiStore } from './stores/ui.js';
import { installI18n } from './i18n/install.js';

const i18n = installI18n(getCurrentInstance().appContext.app);

const ui = useUiStore();
const route = useRoute();
const isDesktop = useMediaQuery('(min-width: 1024px)');
const main = ref(null);

// While the bottom sheet covers the page, keyboard and screen readers stay inside it.
const pageBlocked = computed(() => !isDesktop.value && ui.sheetOpen);

// The page language follows the demo, and is handed back to the portfolio on leaving.
const portfolioLanguage = document.documentElement.lang;
watch(
  i18n.global.locale,
  (locale) => (document.documentElement.lang = locale),
  { immediate: true },
);
// Visitors often arrive from halfway down the portfolio page; start at the top.
onMounted(() => window.scrollTo(0, 0));

onBeforeUnmount(() => {
  document.documentElement.lang = portfolioLanguage;
  ui.sheetOpen = false;
});

watch(
  () => route.path,
  () => main.value?.scrollTo({ top: 0 }),
);
</script>

<template>
  <div class="sp-root flex flex-col">
    <div :inert="pageBlocked || undefined">
      <a
        href="#sp-main"
        class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-sp-surface focus:px-4 focus:py-2 focus:text-sp-ink"
        @click.prevent="main.focus()"
      >
        {{ $t('app.skip') }}
      </a>
      <AppHeader />
    </div>

    <div class="flex min-h-0 flex-1">
      <main
        id="sp-main"
        ref="main"
        tabindex="-1"
        class="@container relative min-w-0 flex-1 overflow-y-auto focus:outline-none"
        :inert="pageBlocked || undefined"
      >
        <!-- Bottom padding keeps content clear of the mobile assistant bar. -->
        <div class="mx-auto max-w-6xl p-4 pb-28 sm:p-6 sm:pb-28 lg:pb-6">
          <RouterView v-slot="{ Component }">
            <Transition name="sp-page" mode="out-in">
              <component :is="Component" />
            </Transition>
          </RouterView>
        </div>
      </main>
      <AssistantPanel :is-desktop="isDesktop" />
    </div>

    <ToastHost />
  </div>
</template>
