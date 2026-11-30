import { beforeEach, describe, expect, it } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { createAppI18n } from '../../src/stockpilot/i18n/index.js';
import en from '../../src/stockpilot/i18n/en.js';
import km from '../../src/stockpilot/i18n/km.js';
import { useAssistantStore } from '../../src/stockpilot/stores/assistant.js';
import { useInventoryStore } from '../../src/stockpilot/stores/inventory.js';

let inventory;
let assistant;
let locale = 'en';
let i18n;

beforeEach(() => {
  setActivePinia(createPinia());
  inventory = useInventoryStore();
  assistant = useAssistantStore();
  locale = 'en';
  i18n = createAppI18n('en');
});

async function ask(text) {
  await assistant.send(text, { t: i18n.global.t, locale: () => locale, delay: 0 });
  const answer = assistant.messages.at(-1);
  return { ...answer, tools: answer.steps.map((step) => step.tool), labels: answer.steps.map((step) => step.label) };
}

const quantity = (name) => inventory.products.find((item) => item.name === name).quantity;
const snapshot = () => JSON.stringify(inventory.products.map((item) => item.quantity));

describe('the example prompts', () => {
  it("What's running low?", async () => {
    const answer = await ask("What's running low?");
    expect(answer.tools).toEqual(['getLowStock']);
    expect(answer.items).toHaveLength(inventory.lowStock.length);
    expect(answer.items.join()).toContain('Milk 1L');
    expect(answer.dataUsed.length).toBeGreaterThan(1);
  });

  it('How many days until we run out of milk?', async () => {
    const answer = await ask('How many days until we run out of milk?');
    expect(answer.tools).toEqual(['searchProduct', 'forecastStockout']);
    expect(answer.text).toContain('Milk 1L will last about 1.6 days');
    expect(answer.text).toContain('Order now');
  });

  it('We received 50 coffee cups', async () => {
    const before = quantity('Coffee Cups 12oz');
    const answer = await ask('We received 50 coffee cups');
    expect(answer.tools).toEqual(['searchProduct', 'updateStock']);
    expect(answer.labels.at(-1)).toBe('Coffee Cups 12oz +50');
    expect(quantity('Coffee Cups 12oz')).toBe(before + 50);
  });

  it('Reorder everything below minimum', async () => {
    const answer = await ask('Reorder everything below minimum');
    expect(answer.tools).toEqual(['getLowStock', 'draftPurchaseOrder']);
    const lines = inventory.draftOrders.flatMap((order) => order.lines);
    expect(lines).toHaveLength(inventory.lowStock.length + inventory.outOfStock.length);
    expect(inventory.draftedByAssistantAt).toBeInstanceOf(Date);
  });

  it('Which supplier is slowest?', async () => {
    const answer = await ask('Which supplier is slowest?');
    expect(answer.tools).toEqual(['supplierInfo']);
    expect(answer.text).toContain('PackRight Supplies is the slowest: 9 days');
  });

  it('What sold best this week?', async () => {
    const answer = await ask('What sold best this week?');
    expect(answer.tools).toEqual(['topSellers']);
    expect(answer.text).toContain(inventory.topSellers(7, 1)[0].name);
    expect(answer.text).toContain('in the last 7 days');
    expect(answer.items).toHaveLength(5);
  });

  it('Show out-of-stock items', async () => {
    const answer = await ask('Show out-of-stock items');
    expect(answer.tools).toEqual(['getOutOfStock']);
    expect(answer.items).toHaveLength(inventory.outOfStock.length);
    expect(answer.items.join()).toContain('Oat Milk 1L');
  });

  it('Sell 5 croissants', async () => {
    const before = quantity('Croissant');
    const soldBefore = inventory.topSellers(1, 99).find((s) => s.name === 'Croissant')?.units ?? 0;
    const answer = await ask('Sell 5 croissants');
    expect(answer.tools).toEqual(['searchProduct', 'updateStock']);
    expect(answer.labels.at(-1)).toBe('Croissant −5');
    expect(quantity('Croissant')).toBe(before - 5);
    expect(inventory.topSellers(1, 99).find((s) => s.name === 'Croissant').units).toBe(soldBefore + 5);
  });
});

describe('other phrasings', () => {
  it.each([
    ['we got 24 milk 1L', 'Milk 1L', 24],
    ['add 12 cola cans', 'Cola Can 330ml', 12],
    ['delivery of 2 dozen eggs', 'Eggs (tray of 30)', 24],
    ['can you add 5 bags of rice?', 'Jasmine Rice 5kg', 5],
    ['sold three chocolate muffins', 'Chocolate Muffin', -3],
    ['we used 2 sugar', 'White Sugar 1kg', -2],
    ['sell 2 crossants', 'Croissant', -2],
    ['received 10 jasmine tea 100 bags', 'Jasmine Tea 100 bags', 10],
    ['could you sell 5 croissants please', 'Croissant', -5],
    ['will you please add 3 milk', 'Milk 1L', 3],
  ])('%s', async (prompt, name, delta) => {
    const before = quantity(name);
    await ask(prompt);
    expect(quantity(name)).toBe(before + delta);
  });

  it.each([
    ['who supplies milk?', 'Mekong Fresh Dairy'],
    ['tell me about PackRight', 'PackRight Supplies delivers in 9 days'],
    ['fastest supplier', 'Golden Wheat Bakery is the fastest: 1 day'],
    ['how much oat milk do we have?', 'Oat Milk 1L is out of stock'],
    ['do we have croissants?', 'Croissant: 18 in stock'],
    ['croissant', 'Croissant: 18 in stock'],
    ['when will we run out of sugar', 'White Sugar 1kg will last'],
    ['what are we running out of?', 'running low'],
    ['what sold best today?', 'today'],
    ['help', 'I can check stock'],
  ])('%s', async (prompt, expected) => {
    expect((await ask(prompt)).text).toContain(expected);
  });
});

describe('safety: nothing changes unless the request is clear', () => {
  it.each([
    "don't sell 5 croissants",
    'how many croissants did we sell this week?',
    'did we receive 50 coffee cups?',
    'sold 2 croissants and 3 baguettes',
    'sell 500 croissants',
    'sell 2.5 croissants',
    'sell 0 croissants',
    'we received 99999999 milk',
    'sell 5 pizzas',
    'sell 5 banana bread',
    'we received 20 cups',
    'order 20 milk',
    'what is the weather like?',
    "we didn't sell 5 croissants",
    "we haven't received 20 milk",
    'we will sell 10 croissants',
    'we might receive 50 coffee cups tomorrow',
    'if we sell 5 croissants',
    'should I use 5 milk',
    'expecting delivery of 30 eggs',
    'we need to add 5 milk',
    'I sold out of milk',
    'មិនបានលក់ក្រ័រសង់ ៥',
    'ស្អែកយើងទទួលបានកែវកាហ្វេ ៥០',
    'កុំលក់ក្រ័រសង់ ៥',
  ])('%s', async (prompt) => {
    const before = snapshot();
    const answer = await ask(prompt);
    expect(snapshot()).toBe(before);
    expect(answer.text).toBeTruthy();
  });

  it('asks which product when several match, then finishes after the answer', async () => {
    const question = await ask('We received 20 cups');
    expect(question.options).toContain('Coffee Cups 12oz');
    expect(question.options).toContain('Iced Drink Cups 16oz');
    const before = quantity('Iced Drink Cups 16oz');
    await ask('Iced Drink Cups 16oz');
    expect(quantity('Iced Drink Cups 16oz')).toBe(before + 20);
  });

  it('asks about an unknown product instead of guessing', async () => {
    const answer = await ask('sell 5 banana bread');
    expect(answer.text).toContain('I could not find "banana bread"');
    expect(answer.options).toContain('Banana Muffin');
  });

  it('asks how many, then applies the number', async () => {
    const before = quantity('Milk 1L');
    const question = await ask('we received milk');
    expect(question.text).toBe('How many Milk 1L did you receive?');
    expect(quantity('Milk 1L')).toBe(before);
    await ask('24');
    expect(quantity('Milk 1L')).toBe(before + 24);
  });

  it('forgets the question after "cancel"', async () => {
    const before = snapshot();
    await ask('we received milk');
    expect((await ask('cancel')).text).toContain('cancelled');
    await ask('24');
    expect(snapshot()).toBe(before);
  });

  it('gives examples when it does not understand', async () => {
    const answer = await ask('tell me a joke');
    expect(answer.options.length).toBeGreaterThan(3);
  });
});

describe('orders and reset', () => {
  it('approving an order removes its items from the drafts but does not change stock', async () => {
    const before = snapshot();
    const first = inventory.draftOrders[0];
    const order = inventory.approveOrder(first.supplierId);
    expect(order.id).toBe('PO-001');
    expect(inventory.draftOrders.map((o) => o.supplierId)).not.toContain(first.supplierId);
    expect(snapshot()).toBe(before);
    expect((await ask('reorder everything below minimum')).text).toContain('already on');
  });

  it('reset during a reply cancels it and restores the data', async () => {
    const before = snapshot();
    const pending = assistant.send('sell 5 croissants', { t: i18n.global.t, locale: () => 'en', delay: 20 });
    assistant.reset();
    inventory.reset();
    await pending;
    expect(snapshot()).toBe(before);
    expect(assistant.messages).toHaveLength(0);
    expect(assistant.busy).toBe(false);
  });
});

describe('Khmer', () => {
  beforeEach(() => {
    locale = 'km';
    i18n = createAppI18n('km');
  });

  const expectedTools = {
    low: ['getLowStock'],
    forecast: ['searchProduct', 'forecastStockout'],
    receive: ['searchProduct', 'updateStock'],
    reorder: ['getLowStock', 'draftPurchaseOrder'],
    slowest: ['supplierInfo'],
    top: ['topSellers'],
    out: ['getOutOfStock'],
    sell: ['searchProduct', 'updateStock'],
  };

  it.each(Object.entries(expectedTools))('the "%s" suggestion works', async (key, tools) => {
    expect((await ask(km.agent.chips[key])).tools).toEqual(tools);
  });

  it('reads Khmer digits', async () => {
    const before = quantity('Coffee Cups 12oz');
    await ask(km.agent.chips.receive);
    expect(quantity('Coffee Cups 12oz')).toBe(before + 50);
  });
});

describe('translations', () => {
  const keys = (object, prefix = '') =>
    Object.entries(object).flatMap(([key, value]) =>
      typeof value === 'object' ? keys(value, `${prefix}${key}.`) : `${prefix}${key}`,
    );

  it('English and Khmer have the same keys', () => {
    expect(keys(km).sort()).toEqual(keys(en).sort());
  });
});
