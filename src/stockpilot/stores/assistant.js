// Chat state. The thinking is in /agent; this store only paces and records it.
import { ref } from 'vue';
import { defineStore } from 'pinia';
import { runAgent } from '../agent/engine.js';
import { createResponses } from '../agent/responses.js';
import { useInventoryStore } from './inventory.js';

const STEP_DELAY = 550;
const ANSWER_DELAY = 400;
const CANCELLED = Symbol('cancelled');

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const useAssistantStore = defineStore('sp-assistant', () => {
  const messages = ref([]);
  const busy = ref(false);
  let pending = null;
  // Reset bumps this, so a reply that is still "typing" can never change the fresh data.
  let session = 0;
  let nextId = 1;

  /** @param {{t: Function, locale: () => string, delay?: number}} options */
  async function send(text, { t, locale, delay }) {
    const content = text.trim();
    if (!content || busy.value) return;

    const run = session;
    const pause = async (ms) => {
      await wait(delay ?? ms);
      if (run !== session) throw CANCELLED;
    };

    busy.value = true;
    messages.value.push({ id: nextId++, role: 'user', text: content });
    messages.value.push({ id: nextId++, role: 'assistant', steps: [], text: '', done: false });
    const answer = messages.value[messages.value.length - 1];

    const step = async (tool, execute, describe) => {
      await pause(STEP_DELAY);
      const result = execute();
      const summary = describe(result);
      const label =
        typeof summary === 'string'
          ? summary
          : t(`summary.${summary.key}`, summary, summary.count ?? 1);
      answer.steps.push({ tool, label });
      return result;
    };

    try {
      const outcome = await runAgent(content, {
        inventory: useInventoryStore(),
        responses: createResponses(t, locale),
        step,
        pending,
      });
      await pause(ANSWER_DELAY);
      pending = outcome.pending;
      Object.assign(answer, outcome.reply, { done: true });
    } catch (error) {
      if (error === CANCELLED) return;
      console.error(error);
      Object.assign(answer, { text: t('assistant.error'), done: true });
    }
    busy.value = false;
  }

  function reset() {
    session += 1;
    pending = null;
    messages.value = [];
    busy.value = false;
  }

  return { messages, busy, send, reset };
});
